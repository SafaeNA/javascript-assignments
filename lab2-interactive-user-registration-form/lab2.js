// ==================== Select DOM Elements ====================

const form = document.getElementById("registrationForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");


// ==================== Load Saved Username ====================

const savedUsername = localStorage.getItem("username");

if (savedUsername !== null) {
  username.value = savedUsername;
}


// ==================== Validate Username ====================

function validateUsername() {
  if (username.validity.valueMissing || username.value.trim() === "") {
    usernameError.textContent = "Username is required.";
    return false;
  }

  if (username.validity.tooShort || username.value.trim().length < 3) {
    usernameError.textContent = "Username must be at least 3 characters.";
    return false;
  }

  usernameError.textContent = "";
  return true;
}


// ==================== Validate Email ====================

function validateEmail() {
  if (email.validity.valueMissing) {
    emailError.textContent = "Email is required.";
    return false;
  }

  if (email.validity.typeMismatch) {
    emailError.textContent = "Please enter a valid email address.";
    return false;
  }

  emailError.textContent = "";
  return true;
}


// ==================== Validate Password ====================

function validatePassword() {
  if (password.validity.valueMissing) {
    passwordError.textContent = "Password is required.";
    return false;
  }

  if (password.validity.tooShort) {
    passwordError.textContent = "Password must be at least 8 characters.";
    return false;
  }

  if (password.validity.patternMismatch) {
    passwordError.textContent =
      "Password must include an uppercase letter, a lowercase letter, and a number.";
    return false;
  }

  passwordError.textContent = "";
  return true;
}


// ==================== Validate Confirm Password ====================

function validateConfirmPassword() {
  if (confirmPassword.validity.valueMissing) {
    confirmPasswordError.textContent = "Please confirm your password.";
    return false;
  }

  if (confirmPassword.value !== password.value) {
    confirmPasswordError.textContent = "Passwords do not match.";
    return false;
  }

  confirmPasswordError.textContent = "";
  return true;
}


// ==================== Real-Time Validation ====================

username.addEventListener("input", validateUsername);

email.addEventListener("input", validateEmail);

password.addEventListener("input", function () {
  validatePassword();

  // Recheck matching passwords when the password changes
  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
});

confirmPassword.addEventListener("input", validateConfirmPassword);


// ==================== Form Submission ====================

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Perform final validation on all fields
  const isUsernameValid = validateUsername();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid = validateConfirmPassword();

  // Focus on the first invalid field
  if (!isUsernameValid) {
    username.focus();
  } else if (!isEmailValid) {
    email.focus();
  } else if (!isPasswordValid) {
    password.focus();
  } else if (!isConfirmPasswordValid) {
    confirmPassword.focus();
  } else {
    // All fields are valid
    localStorage.setItem("username", username.value.trim());

    alert("Registration successful!");

    form.reset();
  }
});