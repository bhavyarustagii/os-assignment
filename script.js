const MIN_LENGTH = 10;
const MAX_LENGTH = 500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const form = document.getElementById("form");
const message = document.getElementById("message");
const result = document.getElementById("result");

// Returns an error message, or an empty string if the input is valid
function validate(name, email, feedback) {
  if (!name || !email || !feedback) return "All fields are required.";
  if (!EMAIL_PATTERN.test(email)) return "Please enter a valid email address.";
  if (feedback.length < MIN_LENGTH || feedback.length > MAX_LENGTH) {
    return `Feedback must be ${MIN_LENGTH} to ${MAX_LENGTH} characters.`;
  }
  return "";
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const feedback = document.getElementById("feedback").value.trim();

  const error = validate(name, email, feedback);
  if (error) {
    result.hidden = true;
    showMessage(error, "error");
    return;
  }

  // Safe output: textContent treats input as plain text, never as HTML
  document.getElementById("outName").textContent = name;
  document.getElementById("outEmail").textContent = email;
  document.getElementById("outFeedback").textContent = feedback;

  result.hidden = false;
  showMessage("Thank you! Your feedback was submitted successfully.", "success");
  form.reset();
});
