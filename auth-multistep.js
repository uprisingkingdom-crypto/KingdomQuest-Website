// === REGISTER PROPERTY MULTI-STEP FORM ===
const registerForm = document.getElementById("registerForm");
const steps = registerForm.querySelectorAll(".form-step");
const nextBtns = registerForm.querySelectorAll(".next-btn");
const prevBtns = registerForm.querySelectorAll(".prev-btn");
const progressSteps = registerForm.querySelectorAll(".progress-step");
const progressFill = document.getElementById("progressFill");

let currentStep = 0;

function showStep(step) {
    steps.forEach((s, index) => {
        s.classList.remove("active");
        if(index === step) s.classList.add("active");
    });

    progressSteps.forEach((ps, index) => {
        ps.classList.remove("active");
        if(index <= step) ps.classList.add("active");
    });

    const progressPercent = ((step + 1) / steps.length) * 100;
    progressFill.style.width = progressPercent + "%";
}

if(steps.length > 0) showStep(currentStep);

nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const inputs = steps[currentStep].querySelectorAll("input[required], select[required], textarea[required]");
        let valid = true;

        inputs.forEach(input => {
            if(input.type === "radio") {
                const radios = steps[currentStep].querySelectorAll(`input[name="${input.name}"]`);
                let radioChecked = false;
                radios.forEach(radio => {
                    if(radio.checked) radioChecked = true;
                });
                if(!radioChecked) valid = false;
            } else if(!input.value) {
                valid = false;
            }
        });

        if(!valid) {
            const errorId = `step${currentStep + 1}Error`;
            const errorMsg = document.getElementById(errorId);
            if(errorMsg) {
                errorMsg.textContent = "Please fill all required fields.";
                errorMsg.style.display = "block";
            }
            return;
        }

        if(currentStep < steps.length - 1) {
            currentStep++;
            showStep(currentStep);
        }
    });
});

prevBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if(currentStep > 0) {
            currentStep--;
            showStep(currentStep);
        }
    });
});

