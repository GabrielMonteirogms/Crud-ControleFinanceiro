import { login, logout, signUp} from "../modules/auth.js";

export function loginUi() {
  const form = document.getElementById("formLogin");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); //evita recarregar
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value

    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Erro de login",
        text: "é obrigatório informar o email e a senha para fazer o login",
        confirmButtonText: "Tentar novamente"
      })
      return
    }

    try {
      await login(email, password);
      await Swal.fire({
        icon: "success",
        title: "Login bem sucedido",
        text: "Redirecionando para o menu...",
      });
      
      window.location.href = "menu.html";
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Erro ao efetuar login",
        text: err.msg || "Erro no login",
        confirmButtonText: "Tentar novamnte",
      });
    }
  });
}

export function logoutUi(){
  document.getElementById('btnLogout').addEventListener
  ('click', logout)
}

export function signUpUi() {
  const form = document.getElementById("formSignUp");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); //evita recarregar
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value

    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Erro de cadastro",
        text: "é obrigatório informar o email e a senha para fazer o cadastro",
        confirmButtonText: "Tentar novamente"
      })
      return
    }

    try {
      await signUp(email, password);
      await Swal.fire({
        icon: "success",
        title: "Cadastro bem sucedido",
        text: "Redirecionando para o menu...",
      });
      
      window.location.href = "index.html";
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Erro ao efetuar cadastro",
        text: err.msg || "Erro no cadastro",
        confirmButtonText: "Tentar novamnte",
      });
    }
  });
}