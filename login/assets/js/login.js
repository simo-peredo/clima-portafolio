const btnLogin = document.getElementById("btnLogin");
const btnRegister = document.getElementById("btnRegister");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("authMessage");

// Tabs
btnLogin.addEventListener("click", () => {
    btnLogin.classList.add("auth__tab--active");
    btnRegister.classList.remove("auth__tab--active");
    loginForm.classList.add("auth__form--active");
    registerForm.classList.remove("auth__form--active");
    message.textContent = "";
});

btnRegister.addEventListener("click", () => {
    btnRegister.classList.add("auth__tab--active");
    btnLogin.classList.remove("auth__tab--active");
    registerForm.classList.add("auth__form--active");
    loginForm.classList.remove("auth__form--active");
    message.textContent = "";
});

// Registro
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = registerForm.querySelector("input[type='email']").value;
    const password = registerForm.querySelector("input[type='password']").value;

    localStorage.setItem("user", JSON.stringify({ email, password }));
    message.textContent = "Registro exitoso. Ahora puedes ingresar.";

    btnLogin.click();
});

// Login
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.querySelector("input[type='email']").value;
    const password = loginForm.querySelector("input[type='password']").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        message.textContent = "No hay usuarios registrados.";
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        message.textContent = `Bienvenida ${email}`;
    } else {
        message.textContent = "Credenciales incorrectas.";
    }
});
