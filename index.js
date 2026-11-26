const authView = document.getElementById("authView");
const dashView = document.getElementById("dashView");
const signupForm = document.getElementById("signupForm");
const goDashLink = document.getElementById("goDashLink");
const backAuthBtn = document.getElementById("backAuthBtn");
const langBtn = document.getElementById("langBtn");
const navItems = document.querySelectorAll(".nav-item");

let isAmharic = false;

function showView(viewId) {
  authView.classList.remove("active-view");
  dashView.classList.remove("active-view");
  document.getElementById(viewId).classList.add("active-view");
}

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    navItems.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    showView(btn.dataset.target);
  });
});

goDashLink.addEventListener("click", (e) => {
  e.preventDefault();
  showView("dashView");
});

backAuthBtn.addEventListener("click", () => {
  showView("authView");
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const pass = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (pass !== confirm) {
    alert(isAmharic ? "የይለፍ ቃሎቹ አይመሳሰሉም!" : "Passwords do not match!");
    return;
  }

  alert(
    isAmharic
      ? "ይህ የዲሞ ቅጽ ነው፤ ዳሽቦርዱን እያሳየን ነው።"
      : "Demo form submitted! Opening dashboard preview."
  );
  showView("dashView");
});

langBtn.addEventListener("click", () => {
  isAmharic = !isAmharic;
  langBtn.textContent = isAmharic ? "English" : "አማርኛ";
  document.getElementById("authTitle").textContent = isAmharic
    ? "አካውንት ይፍጠሩ"
    : "Create Account";
  document.getElementById("authSubtitle").textContent = isAmharic
    ? "ለመጀመር ይመዝገቡ።"
    : "Sign up to get started.";
  document.getElementById("submitBtn").textContent = isAmharic
    ? "ይመዝገቡ"
    : "Sign Up";
});
