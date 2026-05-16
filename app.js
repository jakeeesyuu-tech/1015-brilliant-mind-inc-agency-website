const formCard = document.getElementById("form-card");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const toggleLinks = document.querySelectorAll(".link--toggle");

const forms = { login: loginForm, signup: signupForm };

function setView(view) {
  if (formCard.dataset.view === view) return;

  const outgoing = forms[formCard.dataset.view];
  const incoming = forms[view];

  formCard.classList.add("is-switching");
  outgoing.classList.remove("is-active");
  outgoing.classList.add("is-leaving");

  window.setTimeout(() => {
    outgoing.classList.remove("is-leaving");
    incoming.classList.add("is-active");
    formCard.dataset.view = view;
    formCard.classList.remove("is-switching");
  }, 280);
}

toggleLinks.forEach((btn) => {
  btn.addEventListener("click", () => setView(btn.dataset.view));
});

document.querySelectorAll(".toggle-password").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const eye = btn.querySelector(".icon-eye");
    const eyeOff = btn.querySelector(".icon-eye-off");
    const show = input.type === "password";

    input.type = show ? "text" : "password";
    eye.hidden = show;
    eyeOff.hidden = !show;
    btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

loginForm.addEventListener("submit", (e) => e.preventDefault());
signupForm.addEventListener("submit", (e) => e.preventDefault());
document.querySelector(".btn--google")?.addEventListener("click", (e) => e.preventDefault());
