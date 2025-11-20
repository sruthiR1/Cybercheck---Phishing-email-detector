// Password Strength Checker
function checkPassword() {
    const pwd = document.getElementById("passwordInput").value;
    const output = document.getElementById("passwordResult");

    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score === 0) {
        output.textContent = "Enter a password.";
        output.style.color = "#f85149";
    } else if (score <= 1) {
        output.textContent = "Weak password ⚠️";
        output.style.color = "#f85149";
    } else if (score === 2) {
        output.textContent = "Medium strength 🟡";
        output.style.color = "#d29922";
    } else {
        output.textContent = "Strong password 🟢";
        output.style.color = "#3fb950";
    }
}

// URL Safety Checker
function checkURL() {
    const url = document.getElementById("urlInput").value;
    const output = document.getElementById("urlResult");

    if (url.includes("http://")) {
        output.textContent = "⚠️ Unsafe: Uses HTTP (not encrypted)";
        output.style.color = "#f85149";
        return;
    }

    if (url.length < 5) {
        output.textContent = "Please enter a valid link.";
        output.style.color = "#f85149";
        return;
    }

    output.textContent = "✔️ Looks safe (basic check only)";
    output.style.color = "#3fb950";
}

// Cyber Tips
const tips = [
    "Use different passwords for each account.",
    "Enable 2FA on everything.",
    "Avoid clicking on suspicious links.",
    "Update your software regularly.",
    "Never share your passwords.",
    "Watch for misspellings in scam emails."
];

function showTip() {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById("tipOutput").textContent = randomTip;
}
