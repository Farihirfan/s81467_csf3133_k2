// Select all tracked form fields and progress bar elements
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress");
const readyMsg = document.getElementById("ready-msg");
const signupForm = document.getElementById("signup-form");

// Function to calculate and update form completion percentage
function updateProgress() {
  let filledCount = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each of the 4 fields accounts for 25%
  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  // Display ready message at 100%
  if (percentage === 100) {
    readyMsg.textContent = "Ready to submit!";
  } else {
    readyMsg.textContent = "";
  }
}

// Listen for typing ('input') and dropdown selection ('change')
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Handle form submission
signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Welcome to KampusFit Club! Your membership registration has been submitted.");
  signupForm.reset();
  updateProgress();
});