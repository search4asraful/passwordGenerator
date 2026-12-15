const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const copyNotification = document.getElementById("copyNotification");
const lengthInput = document.getElementById("length");
const lengthSlider = document.getElementById("lengthSlider");
const lengthDecrease = document.getElementById("lengthDecrease");
const lengthIncrease = document.getElementById("lengthIncrease");
const lengthTicks = document.querySelectorAll(".length-tick");
const uppercaseCheck = document.getElementById("uppercase");
const lowercaseCheck = document.getElementById("lowercase");
const numbersCheck = document.getElementById("numbers");
const symbolsCheck = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const passwordList = document.getElementById("passwordList");
const clearHistoryBtn = document.getElementById("clearHistory");
const strengthMeter = document.getElementById("strengthMeter");
const strengthText = document.getElementById("strengthText");
const themeChips = document.querySelectorAll(".theme-chip");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const body = document.body;

const THEME_META_COLORS = {
  linen: "#f6f2ea",
  mist: "#eff3f5",
  dusk: "#1e1f21",
};

// Character sets
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numbersChars = "0123456789";
const symbolsChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// Initialize history
let passwordHistory = JSON.parse(localStorage.getItem("passwordHistory")) || [];
updatePasswordHistory();

// Initialize saved soft color scheme
const urlTheme = new URLSearchParams(window.location.search).get("theme");
const savedTheme = localStorage.getItem("theme");
const candidateTheme = THEME_META_COLORS[urlTheme] ? urlTheme : savedTheme;
const initialTheme = THEME_META_COLORS[candidateTheme] ? candidateTheme : "linen";
applyTheme(initialTheme);

// Event Listeners
generateBtn.addEventListener("click", () => generatePassword({ addToHistory: true }));
copyBtn.addEventListener("click", copyPassword);
clearHistoryBtn.addEventListener("click", clearHistory);

themeChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    applyTheme(chip.dataset.theme);
  });
});

lengthInput.addEventListener("input", () => {
  setLength(lengthInput.value, { syncInput: false });
});

lengthInput.addEventListener("blur", () => {
  setLength(lengthInput.value, { syncInput: true, generate: false });
});

lengthSlider.addEventListener("input", () => {
  setLength(lengthSlider.value);
});

lengthDecrease.addEventListener("click", () => {
  setLength(clampLength(lengthInput.value) - 1);
});

lengthIncrease.addEventListener("click", () => {
  setLength(clampLength(lengthInput.value) + 1);
});

const minLength = Number(lengthSlider.min) || 6;
const maxLength = Number(lengthSlider.max) || 32;

lengthTicks.forEach((tick) => {
  const tickLength = Number(tick.dataset.length);
  const ratio = (tickLength - minLength) / (maxLength - minLength);
  tick.style.setProperty("--tick-ratio", ratio);
  tick.addEventListener("click", () => {
    setLength(tick.dataset.length);
  });
});

function setLength(raw, { syncInput = true, generate = true } = {}) {
  const val = clampLength(raw);
  if (syncInput) {
    lengthInput.value = val;
  }
  lengthSlider.value = val;

  const ratio = (val - minLength) / (maxLength - minLength);
  lengthSlider.style.setProperty("--slider-ratio", ratio);

  lengthDecrease.disabled = val <= minLength;
  lengthIncrease.disabled = val >= maxLength;

  lengthTicks.forEach((tick) => {
    tick.classList.toggle("active", Number(tick.dataset.length) === val);
  });

  if (generate) {
    generatePassword({ addToHistory: false });
  }
}

[uppercaseCheck, lowercaseCheck, numbersCheck, symbolsCheck].forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const anyChecked =
      uppercaseCheck.checked ||
      lowercaseCheck.checked ||
      numbersCheck.checked ||
      symbolsCheck.checked;

    if (!anyChecked) {
      checkbox.checked = true;
      return;
    }

    generatePassword({ addToHistory: false });
  });
});

function clampLength(raw) {
  const parsed = parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 12;
  return Math.min(32, Math.max(6, parsed));
}

function applyTheme(theme) {
  const nextTheme = THEME_META_COLORS[theme] ? theme : "linen";
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("theme", nextTheme);

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", THEME_META_COLORS[nextTheme]);
  }

  themeChips.forEach((chip) => {
    const isActive = chip.dataset.theme === nextTheme;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
}

function getSecureRandomInt(max) {
  if (window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;
    let rand;
    do {
      window.crypto.getRandomValues(array);
      rand = array[0];
    } while (rand >= limit);
    return rand % max;
  }
  return Math.floor(Math.random() * max);
}

// Generate password function
function generatePassword({ addToHistory = true } = {}) {
  const length = clampLength(lengthInput.value);
  let charset = "";

  if (uppercaseCheck.checked) charset += uppercaseChars;
  if (lowercaseCheck.checked) charset += lowercaseChars;
  if (numbersCheck.checked) charset += numbersChars;
  if (symbolsCheck.checked) charset += symbolsChars;

  if (charset === "") {
    alert("Please select at least one character type!");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(getSecureRandomInt(charset.length));
  }

  passwordInput.value = password;
  if (addToHistory) {
    updatePasswordHistory(password);
  }
  checkPasswordStrength(password);
}

// Copy password function
function copyPassword() {
  if (!passwordInput.value) {
    generatePassword({ addToHistory: true });
  }

  copyToClipboard(passwordInput.value);

  copyNotification.classList.add("show");
  setTimeout(() => {
    copyNotification.classList.remove("show");
  }, 2000);
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "");
  temp.style.position = "absolute";
  temp.style.left = "-9999px";
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
}

// Update password history
function updatePasswordHistory(newPassword = null) {
  if (newPassword) {
    passwordHistory.unshift(newPassword);
    if (passwordHistory.length > 5) {
      passwordHistory.pop();
    }
    localStorage.setItem("passwordHistory", JSON.stringify(passwordHistory));
  }

  passwordList.innerHTML = "";
  passwordHistory.forEach((password) => {
    const passwordItem = document.createElement("div");
    passwordItem.classList.add("password-item");
    passwordItem.textContent = password;
    passwordItem.setAttribute("role", "button");
    passwordItem.setAttribute("tabindex", "0");
    passwordItem.setAttribute("aria-label", `Copy password ${password}`);

    const triggerCopy = () => {
      copyToClipboard(password);
      passwordItem.classList.add("copied");
      setTimeout(() => {
        passwordItem.classList.remove("copied");
      }, 1500);
    };

    passwordItem.addEventListener("click", triggerCopy);
    passwordItem.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerCopy();
      }
    });

    passwordList.appendChild(passwordItem);
  });
}

// Clear history
function clearHistory() {
  passwordHistory = [];
  localStorage.removeItem("passwordHistory");
  updatePasswordHistory();
}

// Check password strength
function checkPasswordStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength += 1;
  if (password.length >= 12) strength += 1;

  if (/[A-Z]/.test(password)) strength += 1;
  if (/[a-z]/.test(password)) strength += 1;
  if (/[0-9]/.test(password)) strength += 1;
  if (/[^A-Za-z0-9]/.test(password)) strength += 1;

  strengthMeter.className = "strength-meter-fill";

  if (strength <= 2) {
    strengthMeter.classList.add("strength-weak");
    strengthText.textContent = "Weak";
    strengthText.style.color = "var(--strength-weak)";
  } else if (strength <= 3) {
    strengthMeter.classList.add("strength-fair");
    strengthText.textContent = "Fair";
    strengthText.style.color = "var(--strength-fair)";
  } else if (strength <= 4) {
    strengthMeter.classList.add("strength-good");
    strengthText.textContent = "Good";
    strengthText.style.color = "var(--strength-good)";
  } else {
    strengthMeter.classList.add("strength-strong");
    strengthText.textContent = "Strong";
    strengthText.style.color = "var(--strength-strong)";
  }
}

// Smooth FAQ accordion transitions
document.querySelectorAll(".faq-item").forEach((details) => {
  const summary = details.querySelector("summary");
  const content = details.querySelector(".faq-content");
  if (!summary || !content) return;

  let closeTimer = null;

  if (details.open) {
    details.classList.add("is-expanded");
  }

  summary.addEventListener("click", (e) => {
    e.preventDefault();
    clearTimeout(closeTimer);

    if (details.open && details.classList.contains("is-expanded")) {
      details.classList.remove("is-expanded");
      const onEnd = (ev) => {
        if (ev.target !== content || ev.propertyName !== "grid-template-rows") return;
        content.removeEventListener("transitionend", onEnd);
        if (!details.classList.contains("is-expanded")) {
          details.open = false;
        }
      };
      content.addEventListener("transitionend", onEnd);
      closeTimer = setTimeout(() => {
        content.removeEventListener("transitionend", onEnd);
        if (!details.classList.contains("is-expanded")) {
          details.open = false;
        }
      }, 300);
    } else {
      details.open = true;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          details.classList.add("is-expanded");
        });
      });
    }
  });
});

// Initialize length UI and generate initial password
setLength(lengthInput.value, { generate: false });
generatePassword({ addToHistory: true });
