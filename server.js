/* eslint-disable no-console */
const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const multer = require("multer");
const dotenv = require("dotenv");

const OpenAI = require("openai");
const { GoogleGenAI } = require("@google/genai");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT || 3000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3-flash-preview";
const MAX_FILE_SIZE_MB = Number(process.env.MAX_FILE_SIZE_MB || 10);
const MAX_CHAT_MESSAGES = Number(process.env.MAX_CHAT_MESSAGES || 30);

function requireEnv(key, value) {
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
}

// Basic API hardening
app.use(helmet());
app.disable("x-powered-by");
app.use(cors({ origin: CLIENT_ORIGIN, methods: ["GET", "POST"] }));
app.use(rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));
app.use(express.json({ limit: "1mb" }));

// === Static files ===
// Corrected path: finalkingdomquest/public
const publicDir = path.resolve(__dirname, "public");
app.use(express.static(publicDir, { extensions: ["html"] }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "hybrid-ai-router" });
});

app.get("/", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

// === Helper Functions ===
function safeJsonParse(value, fallback) {
  try { return JSON.parse(value); } catch { return fallback; }
}

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .map((m) => ({
      id: typeof m.id === "string" ? m.id : undefined,
      role: m.role === "assistant" ? "assistant" : "user",
      content: typeof m.content === "string" ? m.content : "",
      createdAt: typeof m.createdAt === "number" ? m.createdAt : undefined,
    }))
    .filter((m) => m.content.trim().length > 0);
}

function getLatestUserMessage(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") return messages[i].content;
  }
  return "";
}

function formatConversationForPrompt(messages, maxMessages) {
  const trimmed = messages.slice(-maxMessages);
  return trimmed
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
    .join("\n");
}

function stripHtmlTags(input) {
  return input.replace(/<[^>]*>/g, " ");
}

function truncateText(input, maxChars) {
  if (typeof input !== "string") return "";
  if (input.length <= maxChars) return input;
  return input.slice(0, maxChars) + `\n\n[Truncated to ${maxChars} characters]`;
}

function detectMimeGroup(mimeType) {
  if (!mimeType) return { group: "unknown", mimeType: "" };
  const mt = mimeType.toLowerCase();
  if (mt.startsWith("image/")) return { group: "image", mimeType: mt };
  if (mt === "application/pdf") return { group: "pdf", mimeType: mt };
  if (mt === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || mt === "application/msword") return { group: "docx", mimeType: mt };
  if (mt.startsWith("text/") || mt.includes("json") || mt.includes("xml") || mt.includes("csv") || mt.includes("html")) return { group: "text", mimeType: mt };
  return { group: "unknown", mimeType: mt };
}

async function extractUploadContext(file) {
  if (!file) return { kind: "none" };
  const { buffer, mimetype, originalname } = file;
  const { group, mimeType } = detectMimeGroup(mimetype);

  if (group === "image") {
    const base64 = buffer.toString("base64");
    return { kind: "image", mimeType, originalName: originalname, base64 };
  }
  if (group === "pdf") {
    const parsed = await pdfParse(buffer);
    return { kind: "text", originalName: originalname, text: truncateText(parsed.text || "", 120_000) };
  }
  if (group === "docx") {
    const extracted = await mammoth.extractRawText({ buffer });
    return { kind: "text", originalName: originalname, text: truncateText(extracted.value || "", 120_000) };
  }
  if (group === "text") {
    const text = buffer.toString("utf8");
    return { kind: "text", originalName: originalname, text: mimetype && mimetype.includes("html") ? stripHtmlTags(text) : text };
  }
  const fallback = buffer.toString("utf8", 0, 200_000);
  return { kind: "text", originalName: originalname, text: truncateText(fallback, 120_000), warning: `Unsupported mimetype (${mimetype})` };
}

function analyzeUserInput(text) {
  const lc = (text || "").toLowerCase();
  const geminiKeywords = ["weather","forecast","temperature","humidity","wind","rain","snow","today","tomorrow","near me","news","headline","breaking","latest","sport","match","live score","score","stock","stocks","crypto","price","market","tour","tourism","travel","itinerary","attraction","attractions","museum","hotel","things to do","tickets","how to get","nearby"];
  const openaiKeywords = ["code","coding","program","bug","error","stack trace","implement","refactor","typescript","javascript","python","react","express","node","frontend","backend","api","function","write","unit test","test","regex"];
  let geminiScore = 0; let openaiScore = 0;
  for (const kw of geminiKeywords) if (lc.includes(kw)) geminiScore += 2;
  for (const kw of openaiKeywords) if (lc.includes(kw)) openaiScore += 2;
  if (/(live|breaking)\b/.test(lc)) geminiScore += 2;
  if (/\b(at|near)\s+me\b/.test(lc) || lc.includes("near me")) geminiScore += 2;
  if (geminiScore >= 4 && geminiScore > openaiScore) return { route: "gemini", intent: "information/live", geminiScore, openaiScore };
  if (openaiScore >= 4 && openaiScore > geminiScore) return { route: "openai", intent: "coding/general", geminiScore, openaiScore };
  if (geminiScore >= 4 && openaiScore >= 4 && Math.abs(geminiScore - openaiScore) <= 2) return { route: "hybrid", intent: "info+coding", geminiScore, openaiScore };
  if (geminiScore > openaiScore) return { route: "gemini", intent: "information/live", geminiScore, openaiScore };
  if (openaiScore > geminiScore) return { route: "openai", intent: "coding/general", geminiScore, openaiScore };
  return { route: "openai", intent: "conversational", geminiScore, openaiScore };
}

function mergeGeminiAndOpenAI(geminiText, openaiText) {
  const g = geminiText?.trim() || ""; const o = openaiText?.trim() || "";
  if (!g) return o; if (!o) return g;
  return [`Gemini (real-time / info):\n${g}`, `\nOpenAI (reasoning / coding):\n${o}`].join("\n");
}

function buildSystemInstructions() {
  return [
    "You are a helpful hybrid AI assistant.",
    "Answer clearly and directly.",
    "If the user asks for real-time or location-specific information, ask a clarifying question when needed.",
    "Preserve code formatting when writing code blocks."
  ].join(" ");
}

function buildPromptText(messages, userMessage, uploadContext) {
  const conversation = formatConversationForPrompt(messages, 16);
  let fileContext = "";
  if (uploadContext?.kind === "text") {
    fileContext = `\n\n[Uploaded document text]\n${uploadContext.text}\n`;
    if (uploadContext.warning) fileContext += `\n[Extraction warning]\n${uploadContext.warning}\n`;
  } else if (uploadContext?.kind === "image") {
    fileContext = `\n\n[User uploaded an image: ${uploadContext.originalName || "image"}]`;
  }
  return [conversation, `\nUser (latest): ${userMessage}`, fileContext, "\nAnswer the user's latest request."].join("\n");
}

// === OpenAI call ===
async function callOpenAI({ messages, userMessage, uploadContext }) {
  requireEnv("OPENAI_API_KEY", OPENAI_API_KEY);
  const client = new OpenAI({ apiKey: OPENAI_API_KEY });
  const instructions = buildSystemInstructions();
  const promptText = buildPromptText(messages, userMessage, uploadContext);
  const content = [{ type: "input_text", text: promptText }];
  if (uploadContext?.kind === "image") {
    const dataUrl = `data:${uploadContext.mimeType};base64,${uploadContext.base64}`;
    content.push({ type: "input_image", image_url: dataUrl });
  }
  const response = await client.responses.create({ model: OPENAI_MODEL, instructions, input: [{ role: "user", content }] });
  return { provider: "openai", text: response.output_text || "" };
}

// === Gemini call ===
function addGeminiSourcesToText(geminiResponse, baseText) {
  try {
    const candidate = geminiResponse?.candidates?.[0];
    const metadata = candidate?.groundingMetadata;
    const chunks = metadata?.groundingChunks;
    if (!Array.isArray(chunks) || chunks.length === 0) return baseText;
    const sources = chunks.map((c, idx) => {
      const uri = c?.web?.uri; const title = c?.web?.title;
      if (!uri) return null;
      return `[${idx+1}] ${title ? `${title} - ` : ""}${uri}`;
    }).filter(Boolean).slice(0,8);
    if (sources.length === 0) return baseText;
    return `${baseText}\n\nSources:\n${sources.join("\n")}`;
  } catch { return baseText; }
}

async function callGemini({ messages, userMessage, uploadContext }) {
  requireEnv("GEMINI_API_KEY", GEMINI_API_KEY);
  const genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  const promptText = buildPromptText(messages, userMessage, uploadContext);
  const tools = [{ googleSearch: {} }];
  let contents;
  if (uploadContext?.kind === "image") contents = [{ inlineData: { mimeType: uploadContext.mimeType, data: uploadContext.base64 } }, { text: promptText }];
  else contents = [{ text: promptText }];
  const response = await genAI.models.generateContent({ model: GEMINI_MODEL, contents, config: { tools } });
  const text = response?.response?.text || response?.text || "";
  const finalText = addGeminiSourcesToText(response, text);
  return { provider: "gemini", text: finalText };
}

function friendlyError(message) { return message || "Sorry, something went wrong while contacting the AI service. Please try again in a moment."; }

// === Multer upload ===
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_FILE_SIZE_MB * 1024 * 1024, files: 1 } });

// === Chat route ===
app.post("/chat", upload.single("file"), async (req, res) => {
  try {
    const messages = typeof req.body.messages === "string" ? safeJsonParse(req.body.messages, []) : req.body.messages;
    const normalized = normalizeMessages(messages).slice(-MAX_CHAT_MESSAGES);
    if (!normalized.length) return res.status(400).json({ error: "Missing messages." });
    const userMessage = getLatestUserMessage(normalized);
    if (!userMessage.trim()) return res.status(400).json({ error: "No user message found in conversation." });
    const uploadContext = await extractUploadContext(req.file);
    const analysis = analyzeUserInput(userMessage);
    const route = analysis.route;

    if (route === "gemini") {
      try {
        const gemini = await callGemini({ messages: normalized, userMessage, uploadContext });
        return res.json({ reply: gemini.text, provider: gemini.provider, routeIntent: analysis.intent });
      } catch { 
        const openai = await callOpenAI({ messages: normalized, userMessage, uploadContext });
        return res.json({ reply: openai.text, provider: openai.provider, routeIntent: analysis.intent });
      }
    }

    if (route === "hybrid") {
      let geminiText = "";
      try { geminiText = (await callGemini({ messages: normalized, userMessage, uploadContext })).text; } 
      catch { const openai = await callOpenAI({ messages: normalized, userMessage, uploadContext }); return res.json({ reply: openai.text, provider: openai.provider, routeIntent: analysis.intent }); }
      try {
        const openai = await callOpenAI({ messages: normalized, userMessage, uploadContext });
        return res.json({ reply: mergeGeminiAndOpenAI(geminiText, openai.text), provider: "openai+gemini", routeIntent: analysis.intent });
      } catch { return res.json({ reply: `${geminiText}\n\n[OpenAI unavailable: ${friendlyError()}]`, provider: "gemini", routeIntent: analysis.intent }); }
    }

    // Default OpenAI route
    try {
      const openai = await callOpenAI({ messages: normalized, userMessage, uploadContext });
      return res.json({ reply: openai.text, provider: openai.provider, routeIntent: analysis.intent });
    } catch { return res.status(502).json({ error: friendlyError() }); }

  } catch (err) {
    console.warn("Unhandled /chat error:", err?.message || err);
    return res.status(500).json({ error: friendlyError() });
  }
});

// === Fallback 404 ===
app.use((_req, res) => { res.status(404).json({ error: "Not found" }); });

// === Start server ===
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));