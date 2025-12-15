
const btnLogin = document.getElementById("btn_login");
const email = document.getElementById("id_mail");
const psw = document.getElementById("id_psw");

const emailError = document.getElementById("empty_email_error");
const pswError = document.getElementById("empty_psw_error");
const loginError = document.getElementById("login_error_error");

btnLogin.addEventListener("click", () => {
  emailError.textContent = "";
  pswError.textContent = "";
  loginError.textContent = "";

  if (!email.value) {
    emailError.textContent = "Ingrese un email";
    return;
  }

  if (!psw.value) {
    pswError.textContent = "Ingrese una contraseña";
    return;
  }

  // LOGIN SIMULADO
  if (email.value === "admin@admin.com" && psw.value === "admin123") {
    window.location.href = "pages/bienvenida.html";
  } else {
    loginError.textContent = "Email o contraseña incorrectos";
    
  }
});

