const form = document.getElementById("supportForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    message.textContent = "Merci de remplir tous les champs.";
    message.style.color = "#fca5a5";
    return;
  }

  // À connecter plus tard à une vraie base de données / Google Form / API
  message.textContent = "Merci ! Votre soutien a bien été pris en compte.";
  message.style.color = "#86efac";

  form.reset();
});
