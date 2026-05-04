// DOM Elements
const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCheck = document.getElementById("uppercase");
const lowercaseCheck = document.getElementById("lowercase");
const numbersCheck = document.getElementById("numbers");
const symbolsCheck = document.getElementById("symbols");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");

const toast = document.getElementById("toast");
const togglePassword = document.getElementById("togglePassword");

const historyList = document.getElementById("historyList");

// Character Sets
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+[]{}<>?/";

// Update Length Value
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
  generatePassword();
});

// Generate Password Function
const generatePassword = () => {

  let characters = "";

  if (uppercaseCheck.checked) {
    characters += upperChars;
  }

  if (lowercaseCheck.checked) {
    characters += lowerChars;
  }

  if (numbersCheck.checked) {
    characters += numberChars;
  }

  if (symbolsCheck.checked) {
    characters += symbolChars;
  }

  // Validation
  if (characters.length === 0) {
    alert("Please select at least one option!");
    passwordInput.value = "";
    return;
  }

  let password = "";

  for (let i = 0; i < lengthSlider.value; i++) {

    const randomIndex = Math.floor(
      Math.random() * characters.length
    );

    password += characters[randomIndex];
  }

  passwordInput.value = password;

  checkStrength(password);

  saveToHistory(password);
};

// Password Strength
const checkStrength = (password) => {

  let strength = 0;

  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;

  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength <= 2) {
    strengthText.textContent = "Weak";
    strengthFill.style.width = "33%";
    strengthFill.style.background = "#ef4444";
  }
  else if (strength <= 4) {
    strengthText.textContent = "Medium";
    strengthFill.style.width = "66%";
    strengthFill.style.background = "#f59e0b";
  }
  else {
    strengthText.textContent = "Strong";
    strengthFill.style.width = "100%";
    strengthFill.style.background = "#22c55e";
  }
};

// Copy Password
copyBtn.addEventListener("click", async () => {

  if (passwordInput.value === "") {
    return;
  }

  try {

    await navigator.clipboard.writeText(
      passwordInput.value
    );

    showToast();

  } catch (error) {
    console.log(error);
  }
});

// Toast Function
const showToast = () => {

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
};

// Toggle Password Visibility
togglePassword.addEventListener("click", () => {

  if (passwordInput.type === "password") {

    passwordInput.type = "text";
    togglePassword.classList.remove("fa-eye");
    togglePassword.classList.add("fa-eye-slash");

  } else {

    passwordInput.type = "password";
    togglePassword.classList.remove("fa-eye-slash");
    togglePassword.classList.add("fa-eye");
  }
});

// Save Password History
const saveToHistory = (password) => {

  let history =
    JSON.parse(localStorage.getItem("passwordHistory")) || [];

  history.unshift(password);

  history = history.slice(0, 5);

  localStorage.setItem(
    "passwordHistory",
    JSON.stringify(history)
  );

  displayHistory();
};

// Display History
const displayHistory = () => {

  const history =
    JSON.parse(localStorage.getItem("passwordHistory")) || [];

  historyList.innerHTML = "";

  history.forEach((item) => {

    const li = document.createElement("li");

    li.textContent = item;

    historyList.appendChild(li);
  });
};

// Event Listeners
generateBtn.addEventListener("click", generatePassword);

// Auto Generate on Checkbox Change
const checkboxes = document.querySelectorAll(
  ".options input"
);

checkboxes.forEach((checkbox) => {

  checkbox.addEventListener("change", generatePassword);

});

// Initial Load
displayHistory();
generatePassword();