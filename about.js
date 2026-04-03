// ============================================
// LESOTHO ABOUT PAGE - MODERN VERSION
// ============================================

// SAMPLE DATA
const landmarks = {
    maseru: {
        name: "Maseru",
        coords: [-29.6100, 27.4833],
        description: "The capital and largest city of Lesotho, founded in 1869 as a colonial outpost",
        funFact: "Maseru's name means 'place of red sandstone' in Sesotho"
    },
    "thaba-bosiu": {
        name: "Thaba Bosiu",
        coords: [-29.5500, 27.7167],
        description: "Historic mountain fortress and the birthplace of the Basotho nation",
        funFact: "Thaba Bosiu means 'night mountain' - a strategic refuge for King Moshoeshoe I"
    },
    "maletsunyane": {
        name: "Maletsunyane Falls",
        coords: [-29.7333, 28.3333],
        description: "Southern Africa's highest single-drop waterfall at 192 meters",
        funFact: "The waterfall cascades dramatically into a scenic gorge perfect for adventure sports"
    },
    katse: {
        name: "Katse Dam",
        coords: [-29.5667, 28.0167],
        description: "Second highest dam in Africa, an engineering marvel of the highlands",
        funFact: "The dam supplies water and clean energy across the entire southern Africa region"
    },
    malealea: {
        name: "Malealea",
        coords: [-29.8500, 28.2167],
        description: "Adventure hub offering hiking, horseback trekking, and cultural immersion",
        funFact: "Famous for pony trekking routes through traditional Basotho villages"
    }
};

const quizData = [
    {
        question: "What is the highest peak in Lesotho?",
        options: ["Thabana Ntlenyana", "Katse Peak", "Drakensberg Peak", "Maseru Hill"],
        correct: 0,
        funFact: "Thabana Ntlenyana stands at 3,482 meters!"
    },
    {
        question: "In what year did Lesotho gain independence?",
        options: ["1960", "1965", "1966", "1968"],
        correct: 2,
        funFact: "October 4, 1966 - Lesotho's independence day"
    },
    {
        question: "Which river forms part of Lesotho's border?",
        options: ["Vaal River", "Orange River", "Limpopo River", "Thukela River"],
        correct: 1,
        funFact: "The Orange River is southern Africa's largest river system"
    },
    {
        question: "What is the traditional Basotho blanket called?",
        options: ["Kobo", "Morijo", "Sekobo", "Thapa"],
        correct: 0,
        funFact: "Basotho blankets are UNESCO Intangible Cultural Heritage"
    },
    {
        question: "What percentage of Lesotho is mountainous terrain?",
        options: ["50%", "65%", "80%", "95%"],
        correct: 2,
        funFact: "Lesotho is the highest country in Africa by elevation!"
    }
];

const galleryData = [
    {
        title: "Drakensberg Peaks",
        description: "Dramatic mountain ranges creating a stunning natural border",
        image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'><defs><linearGradient id='sky1' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' style='stop-color:%238dd3d3;stop-opacity:1' /><stop offset='100%' style='stop-color:%23c8e6f5;stop-opacity:1' /></linearGradient><linearGradient id='mount1' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' style='stop-color:%234F46E5;stop-opacity:0.8' /><stop offset='100%' style='stop-color:%231E3A8A;stop-opacity:1' /></linearGradient></defs><rect fill='url(%23sky1)' width='1200' height='600'/><polygon points='0,400 300,100 600,350 900,80 1200,300 1200,600 0,600' fill='url(%23mount1)'/><polygon points='50,450 250,200 450,400 650,150 850,350 1050,180 1200,400 1200,600 0,600' fill='%233d5a3d'/></svg>"
    },
    {
        title: "Maletsunyane Waterfall",
        description: "A powerful 192m cascade surrounded by dramatic cliffs",
        image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'><defs><linearGradient id='water' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' style='stop-color:%2306B6D4;stop-opacity:0.6' /><stop offset='100%' style='stop-color:%230369A1;stop-opacity:1' /></linearGradient></defs><rect fill='%238dd3d3' width='1200' height='600'/><rect x='450' y='0' width='300' height='500' fill='url(%23water)'/><polygon points='0,500 600,200 1200,500 1200,600 0,600' fill='%235a7c59'/></svg>"
    },
    {
        title: "Katse Dam",
        description: "A massive engineering feat supplying water to the region",
        image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'><defs><linearGradient id='dam' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' style='stop-color:%234A90E2;stop-opacity:1' /><stop offset='100%' style='stop-color:%23003D82;stop-opacity:1' /></linearGradient></defs><rect fill='%238dd3d3' width='1200' height='600'/><rect x='200' y='250' width='800' height='200' fill='url(%23dam)'/><polygon points='0,250 600,50 1200,250 1200,600 0,600' fill='%235a7c59'/></svg>"
    },
    {
        title: "Maseru Sunset",
        description: "Golden hour over the capital city in the valley",
        image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'><defs><linearGradient id='sunset' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' style='stop-color:%23FCA5A5;stop-opacity:1' /><stop offset='50%' style='stop-color:%23FB923C;stop-opacity:1' /><stop offset='100%' style='stop-color:%2391651E;stop-opacity:1' /></linearGradient></defs><rect fill='url(%23sunset)' width='1200' height='600'/><circle cx='600' cy='150' r='100' fill='%23FCD34D'/><polygon points='0,400 300,150 600,350 900,120 1200,300 1200,600 0,600' fill='%23451A03'/></svg>"
    },
    {
        title: "Highland Meadows",
        description: "Verdant grasslands surrounded by misty mountains",
        image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'><defs><linearGradient id='meadow' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' style='stop-color:%2394E1FF;stop-opacity:1' /><stop offset='100%' style='stop-color:%23E0F2FE;stop-opacity:1' /></linearGradient></defs><rect fill='url(%23meadow)' width='1200' height='600'/><polygon points='0,350 400,200 800,350 1200,200 1200,400 0,400' fill='%2386EFAC'/><polygon points='0,400 300,300 600,400 900,300 1200,400 1200,600 0,600' fill='%235a7c59'/></svg>"
    },
    {
        title: "Basotho Culture",
        description: "Traditional blankets and rich cultural heritage",
        image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'><rect fill='%23F8FAFC' width='1200' height='600'/><rect x='200' y='150' width='300' height='300' fill='%231E3A8A'/><rect x='650' y='150' width='300' height='300' fill='%23F59E0B'/><polygon points='350,450 500,250 650,450' fill='%2364748B'/><polygon points='800,450 950,250 1100,450' fill='%2364748B'/></svg>"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];
let galleryIndex = 0;
let map;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    initializeMap();
    initializeGallery();
    initializeQuiz();
    initializeTheme();
    initializePanorama();
    observeElements();
});

// ============================================
// THEME SYSTEM
// ============================================

function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('lesotho-theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', function () {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('lesotho-theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// ============================================
// MAP INITIALIZATION (LEAFLET)
// ============================================

function initializeMap() {
    map = L.map('map').setView([-29.61, 27.48], 7);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add markers
    Object.values(landmarks).forEach(landmark => {
        const marker = L.marker(landmark.coords, {
            icon: L.icon({
                iconUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233b82f6"><path d="M12 0C7.03 0 3 4.03 3 9c0 5.25 9 15 9 15s9-9.75 9-15c0-4.97-4.03-9-9-9zm0 12c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>',
                iconSize: [32, 32],
                iconAnchor: [16, 32]
            })
        }).addTo(map);
        
        marker.bindPopup(`
            <div style="padding: 10px;">
                <h3 style="margin: 0 0 8px 0; color: #3b82f6; font-weight: 700;">${landmark.name}</h3>
                <p style="margin: 0 0 10px 0; font-size: 0.9rem;">${landmark.description}</p>
                <p style="margin: 0; font-size: 0.85rem; color: #666;"><strong>📌 Fun Fact:</strong> ${landmark.funFact}</p>
            </div>
        `);
    });
    
    // Draw route
    const coords = Object.values(landmarks).map(l => l.coords);
    L.polyline(coords, {
        color: '#3b82f6',
        weight: 2,
        opacity: 0.5,
        dashArray: '5, 10'
    }).addTo(map);
}

// ============================================
// PANORAMA VIEWER
// ============================================

function initializePanorama() {
    const viewer = document.getElementById('panoramaViewer');
    const image = document.querySelector('.panorama-image');
    let isDown = false;
    let startX;
    
    viewer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX;
    });
    
    viewer.addEventListener('mouseup', () => {
        isDown = false;
    });
    
    viewer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - startX;
        const currentTransform = image.style.transform || 'translateX(0px)';
        const match = currentTransform.match(/-?\d+/);
        const currentX = match ? parseInt(match[0]) : 0;
        image.style.transform = `translateX(${Math.max(Math.min(currentX - x / 2, 0), -500)}px)`;
    });
    
    viewer.addEventListener('mouseleave', () => {
        isDown = false;
    });
}

// ============================================
// GALLERY
// ============================================

function initializeGallery() {
    const carousel = document.getElementById('galleryCarousel');
    
    galleryData.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `
            <img src="${item.image}" class="gallery-item-image" onclick="openGalleryModal(${idx})">
            <div class="gallery-item-caption">${item.title}</div>
        `;
        carousel.appendChild(div);
    });
}

function nextGallery() {
    galleryIndex = (galleryIndex + 1) % galleryData.length;
    updateGalleryPosition();
}

function prevGallery() {
    galleryIndex = (galleryIndex - 1 + galleryData.length) % galleryData.length;
    updateGalleryPosition();
}

function updateGalleryPosition() {
    const carousel = document.getElementById('galleryCarousel');
    carousel.style.transform = `translateX(-${galleryIndex * 100}%)`;
}

function openGalleryModal(idx) {
    const modal = document.getElementById('galleryModal');
    const item = galleryData[idx];
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalDesc').textContent = item.description;
    modal.style.display = 'flex';
}

function closeGalleryModal() {
    document.getElementById('galleryModal').style.display = 'none';
}

document.getElementById('galleryModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'galleryModal') closeGalleryModal();
});

// ============================================
// QUIZ SYSTEM
// ============================================

function initializeQuiz() {
    selectedAnswers = new Array(quizData.length).fill(null);
    displayQuestion();
}

function displayQuestion() {
    const quiz = quizData[currentQuestion];
    document.getElementById('quizQuestion').textContent = quiz.question;
    document.getElementById('currentQuestion').textContent = currentQuestion + 1;
    document.getElementById('totalQuestions').textContent = quizData.length;
    
    const progressPercent = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progressFill').style.width = progressPercent + '%';
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';
    
    quiz.options.forEach((option, idx) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        if (selectedAnswers[currentQuestion] === idx) {
            button.classList.add('selected');
        }
        button.textContent = option;
        button.addEventListener('click', () => {
            selectedAnswers[currentQuestion] = idx;
            displayQuestion();
        });
        optionsContainer.appendChild(button);
    });
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        showQuizScore();
    }
}

function showQuizScore() {
    score = selectedAnswers.filter((ans, idx) => ans === quizData[idx].correct).length;
    
    document.getElementById('quizCard').classList.add('hidden');
    document.getElementById('quizScore').classList.remove('hidden');
    document.getElementById('scoreDisplay').textContent = `${score}/${quizData.length}`;
    
    let message = '';
    const percent = (score / quizData.length) * 100;
    if (percent === 100) message = '🏆 Perfect! You are a Lesotho expert!';
    else if (percent >= 80) message = '🎉 Excellent! Great knowledge of the Kingdom!';
    else if (percent >= 60) message = '👍 Good! Keep exploring Lesotho!';
    else message = '📚 Keep learning! Lesotho is fascinating!';
    
    document.getElementById('scoreMessage').textContent = message;
}

function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswers = new Array(quizData.length).fill(null);
    document.getElementById('quizCard').classList.remove('hidden');
    document.getElementById('quizScore').classList.add('hidden');
    displayQuestion();
}

// ============================================
// ANIMATED COUNTERS
// ============================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-value');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const update = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };
        
        update();
    });
}

// ============================================
// INTERSECTION OBSERVER
// ============================================

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                if (entry.target.id === 'stats') {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.2 });
    
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// ============================================
// SOCIAL SHARING
// ============================================

function shareOnTwitter() {
    const url = window.location.href;
    const text = "Discover the Kingdom in the Sky! Explore beautiful Lesotho 🏔️";
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
}

function shareOnWhatsApp() {
    const url = window.location.href;
    const text = "Check out this amazing interactive guide to Lesotho! 🏔️🇱🇸";
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
}

function shareOnFacebook() {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
}

function shareFact(fact) {
    const url = window.location.href;
    const text = `${fact} Learn more: `;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + url)}`);
}

function toggleBookmark() {
    const icon = document.getElementById('bookmarkIcon');
    const bookmarks = JSON.parse(localStorage.getItem('lesotho-bookmarks')) || [];
    const currentUrl = window.location.href;
    
    if (bookmarks.includes(currentUrl)) {
        bookmarks.splice(bookmarks.indexOf(currentUrl), 1);
        icon.classList.remove('fas');
        icon.classList.add('far');
    } else {
        bookmarks.push(currentUrl);
        icon.classList.remove('far');
        icon.classList.add('fas');
    }
    
    localStorage.setItem('lesotho-bookmarks', JSON.stringify(bookmarks));
    alert(bookmarks.includes(currentUrl) ? '⭐ Bookmarked!' : '📌 Removed from bookmarks');
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeGalleryModal();
});