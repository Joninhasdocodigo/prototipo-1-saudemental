const linksInternos = document.querySelectorAll('a[href^="#"]');

linksInternos.forEach((link) => {
  link.addEventListener("click", (evento) => {
    const idDestino = link.getAttribute("href");
    const secaoDestino = document.querySelector(idDestino);

    if (secaoDestino === null) {
      evento.preventDefault();
      alert("Esse recurso ainda está em desenvolvimento.");
      return;
    }

    evento.preventDefault();

    secaoDestino.scrollIntoView({
      behavior: "smooth"
    });
  });
});

function abrirMapa() {

  const caixa = document.getElementById("map");
  caixa.style.display = "flex";
}

function fecharMapa() {
  const caixa = document.getElementById("map");
  caixa.style.display = "none";
}

const formCadastro = document.querySelector("#form-cadastro");
const formLogin = document.querySelector("#form-login");
const inputCpf = document.querySelector("#cad-cpf");

if (inputCpf) {
  inputCpf.addEventListener("input", () => {
    let valor = inputCpf.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    inputCpf.value = valor;
  });
}

if (formCadastro) {
  formCadastro.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.querySelector("#cad-nome").value;
    const email = document.querySelector("#cad-email").value;
    const senha = document.querySelector("#cad-senha").value;

    localStorage.setItem("nomeCadastrado", nome);
    localStorage.setItem("emailCadastrado", email);
    localStorage.setItem("senhaCadastrada", senha);

    alert("Cadastro realizado com sucesso!");
    formCadastro.reset();
  });
}

if (formLogin) {
  formLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const email = document.querySelector("#login-email").value;
    const senha = document.querySelector("#login-senha").value;

    const emailSalvo = localStorage.getItem("emailCadastrado");
    const senhaSalva = localStorage.getItem("senhaCadastrada");

    if (email === emailSalvo && senha === senhaSalva) {
      alert("Login realizado com sucesso!");
      window.location.href = "../index.html";
    } else {
      alert("E-mail ou senha incorretos.");
    }
  });
}