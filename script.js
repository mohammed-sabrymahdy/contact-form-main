// ========== DOM Elements ==========
const form = {
  firstName: document.getElementById("firstName"),
  lastName: document.getElementById("lastName"),
  email: document.getElementById("email"),
  queryType: document.getElementsByName("queryType"),
  message: document.getElementById("message"),
  consent: document.getElementById("consent"),
  submitBtn: document.getElementById("submitBtn"),
  toast: document.getElementById("successToast"),
};

const errors = {
  firstName: document.getElementById("firstNameError"),
  lastName: document.getElementById("lastNameError"),
  email: document.getElementById("emailError"),
  queryType: document.getElementById("queryTypeError"),
  message: document.getElementById("messageError"),
  consent: document.getElementById("consentError"),
};

// ========== Validation Functions ==========

/**
 * Validate email format
 */
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Show error message
 */
function showError(field, message) {
  const errorElement = errors[field];
  const inputElement = form[field];

  if (errorElement && inputElement) {
    errorElement.textContent = message;
    errorElement.classList.add("show");

    // Handle NodeList (radio buttons)
    if (inputElement.length) {
      inputElement.forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
    } else {
      inputElement.classList.add("error");
      inputElement.setAttribute("aria-invalid", "true");
    }
  }
}

/**
 * Clear error message
 */
function clearError(field) {
  const errorElement = errors[field];
  const inputElement = form[field];

  if (errorElement && inputElement) {
    errorElement.textContent = "";
    errorElement.classList.remove("show");

    // Handle NodeList (radio buttons)
    if (inputElement.length) {
      inputElement.forEach((input) => {
        input.setAttribute("aria-invalid", "false");
      });
    } else {
      inputElement.classList.remove("error");
      inputElement.setAttribute("aria-invalid", "false");
    }
  }
}

/**
 * Get selected radio button value
 */
function getSelectedRadio() {
  for (let radio of form.queryType) {
    if (radio.checked) {
      return radio.value;
    }
  }
  return "";
}

/**
 * Validate entire form
 */
function validateForm() {
  let isValid = true;

  // Clear all previous errors
  Object.keys(errors).forEach((field) => clearError(field));

  // Validate First Name
  if (!form.firstName.value.trim()) {
    showError("firstName", "This field is required");
    isValid = false;
  }

  // Validate Last Name
  if (!form.lastName.value.trim()) {
    showError("lastName", "This field is required");
    isValid = false;
  }

  // Validate Email
  if (!form.email.value.trim()) {
    showError("email", "This field is required");
    isValid = false;
  } else if (!validateEmail(form.email.value)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  }

  // Validate Query Type
  if (!getSelectedRadio()) {
    showError("queryType", "Please select a query type");
    isValid = false;
  }

  // Validate Message
  if (!form.message.value.trim()) {
    showError("message", "This field is required");
    isValid = false;
  }

  // Validate Consent
  if (!form.consent.checked) {
    showError(
      "consent",
      "To submit this form, please consent to being contacted"
    );
    isValid = false;
  }

  return isValid;
}

/**
 * Reset form to initial state
 */
function resetForm() {
  form.firstName.value = "";
  form.lastName.value = "";
  form.email.value = "";
  form.message.value = "";
  form.consent.checked = false;

  // Uncheck all radio buttons
  form.queryType.forEach((radio) => {
    radio.checked = false;
  });

  // Clear all errors
  Object.keys(errors).forEach((field) => clearError(field));
}

/**
 * Show success toast
 */
function showSuccessToast() {
  form.toast.classList.add("show");

  // Hide toast after 5 seconds
  setTimeout(() => {
    form.toast.classList.remove("show");
  }, 5000);
}

/**
 * Handle form submission
 */
function handleSubmit() {
  if (validateForm()) {
    // Show success message
    showSuccessToast();

    // Reset form
    resetForm();

    // Log form data (for demonstration)
    console.log("Form submitted successfully!");
  } else {
    // Focus on first error
    const firstError = document.querySelector(".error-message.show");
    if (firstError) {
      const fieldId = firstError.id.replace("Error", "");
      const field = document.getElementById(fieldId);
      if (field) {
        field.focus();
      }
    }
  }
}

// ========== Event Listeners ==========

/**
 * Submit button click
 */
form.submitBtn.addEventListener("click", handleSubmit);

/**
 * Clear error on input change
 */
form.firstName.addEventListener("input", () => clearError("firstName"));
form.lastName.addEventListener("input", () => clearError("lastName"));
form.email.addEventListener("input", () => clearError("email"));
form.message.addEventListener("input", () => clearError("message"));
form.consent.addEventListener("change", () => clearError("consent"));

// Clear query type error when any radio is selected
form.queryType.forEach((radio) => {
  radio.addEventListener("change", () => clearError("queryType"));
});

/**
 * Handle Enter key press (except in textarea)
 */
document.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
    e.preventDefault();
    handleSubmit();
  }
});

/**
 * Close toast on click
 */
form.toast.addEventListener("click", () => {
  form.toast.classList.remove("show");
});

// ========== Initialize ==========
console.log("Contact Form initialized successfully!");
