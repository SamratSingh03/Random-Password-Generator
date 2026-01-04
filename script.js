// --- CONFIG & CHARSET ---
const charsets = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

// --- SELECTORS ---
const display = document.getElementById('passwordDisplay');
const lengthSlider = document.getElementById('lengthSlider');
const lengthVal = document.getElementById('lengthVal');
const strengthText = document.getElementById('strengthText');
const dots = document.querySelectorAll('.strength-dot');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

const options = {
    upper: document.getElementById('upper'),
    lower: document.getElementById('lower'),
    numbers: document.getElementById('numbers'),
    symbols: document.getElementById('symbols')
};

// --- CORE FUNCTIONS ---

const updateStrength = (pwd) => {
    let score = 0;
    if (pwd.length > 12) score++;
    if (pwd.length > 20) score++;
    if (/[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)) score++;
    if (Object.values(options).filter(o => o.checked).length >= 3) score++;

    // Reset Dots
    dots.forEach((dot, i) => {
        dot.style.background = i <= score ? '#818cf8' : 'rgba(255,255,255,0.1)';
        dot.style.boxShadow = i <= score ? '0 0 10px #818cf8' : 'none';
    });

    const labels = ["Insecure", "Weak", "Moderate", "Strong", "Military"];
    strengthText.innerText = labels[score];
};

const generate = () => {
    let pool = "";
    Object.keys(options).forEach(key => {
        if (options[key].checked) pool += charsets[key];
    });

    if (!pool) {
        display.value = "SELECT TYPE";
        return;
    }

    const length = parseInt(lengthSlider.value);
    const randomBuffer = new Uint32Array(length);
    window.crypto.getRandomValues(randomBuffer);

    let result = "";
    for (let i = 0; i < length; i++) {
        result += pool[randomBuffer[i] % pool.length];
    }

    display.value = result;
    updateStrength(result);
};

// --- LISTENERS ---

lengthSlider.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
    generate();
});

Object.values(options).forEach(opt => {
    opt.addEventListener('change', generate);
});

generateBtn.onclick = () => {
    // Add a simple rotation animation to the button icon if we had one
    generate();
};

copyBtn.onclick = () => {
    if (display.value === "SELECT TYPE") return;
    navigator.clipboard.writeText(display.value);
    
    const icon = copyBtn.querySelector('i');
    icon.className = "fas fa-check text-green-400";
    setTimeout(() => icon.className = "far fa-copy", 1500);
};

// Initial Start
generate();