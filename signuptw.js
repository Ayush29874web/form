let login = document.querySelector(".signup");
let user = document.querySelector(".user");
let email = document.querySelector(".email");
let password = document.querySelector(".pass");
let i = 1;
login.addEventListener("click", () => {
  localStorage.setItem("username" + i, user.value);
  localStorage.setItem("Email" + i, email.value);
  localStorage.setItem("password" + i, password.value);
  user.value = "";
  email.value = "";
  password.value = "";
  i++;
  alert("saved");
});