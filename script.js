const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentId = document.getElementById("studentId").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!studentId || !password) {
    message.textContent = "Please enter both your Student ID and password.";
    message.className = "message error";
    return;
  }

  message.textContent = "Welcome, " + studentId + "! Login successful (demo).";
  message.className = "message success";
});
