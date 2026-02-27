// URL da API
const API_URL = "http://localhost:5219/api";
// Captura o formulário pelo ID
// Busca o formulário pelo id "loginForm"
const params = new URLSearchParams(window.location.search);

// Adiciona um evento que será executado quando o formulário for enviado
async function login(){

    // Captura o valor digitado no campo email
    const email = document.getElementById("email").value;

    // Captura o valor digitado no campo senha
    const senha = document.getElementById("senha").value;

    // Faz a requisição para o endpoint de login da API
    const response = await fetch(`${API_URL}/auth/login`, {
    

        // Método HTTP POST (envia dados)
        method: "POST",

        // Cabeçalhos da requisição
        headers: {
            "Content-Type": "application/json"
        },

        // Corpo da requisição convertido para JSON
        body: JSON.stringify({
            email: email,
            senha: senha
        })
    });

    // Pega o elemento onde será exibida a mensagem
    const mensagem = document.getElementById("mensagem");

    // Verifica se a resposta da API foi bem-sucedida (status 200)
    if (response.ok) {

        // Converte a resposta da API para objeto JavaScript
        const usuario = await response.json();

        // Exibe mensagem de sucesso
        mensagem.innerText = "Login realizado com sucesso!";
        mensagem.style.color = "#1db954";

        // Salva o usuário logado no navegador
        // Isso permite usar os dados depois (playlist, músicas, etc.)
        localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

        // Aqui você redireciona para outra página
        window.location.href = "home.html";

    } else {

        // Caso email ou senha estejam errados
        mensagem.innerText = "Email ou senha inválidos";
        mensagem.style.color = "#e91429";
    }
}


// Funções do Modal
function abrirModal(event) {
    event.preventDefault();
    const modal = document.getElementById("modalCadastro");
    modal.classList.add("ativo");
}

function fecharModal() {
    const modal = document.getElementById("modalCadastro");
    modal.classList.remove("ativo");
}

function voltarLogin(event) {
    event.preventDefault();
    fecharModal();
}

// Fechar modal ao clicar fora do conteúdo
document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("modalCadastro");
    
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            fecharModal();
        }
    });
});


// Cadastro de usuário
async function cadastro() {
    const nomeC = document.getElementById("nomeC").value;
    const emailC = document.getElementById("emailC").value;
    const senhaC = document.getElementById("senhaC").value;

    const response = await fetch(`${API_URL}/Usuarios`, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        // Corpo da requisição convertido para JSON
        body: JSON.stringify({
            nome: nomeC,
            email: emailC,
            senha: senhaC
        })
    });

    const mensagem = document.getElementById("mensagem");

    if (response.ok) {
    const data = await response.json();
    mensagem.innerText = data.mensagem;
    mensagem.style.color = "#1db954";
} else {
    const erro = await response.json();
    mensagem.innerText = erro.mensagem;
    mensagem.style.color = "#e91429";
}

}
// Busca o usuário salvo no login
const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

// Verifica se existe usuário logado
if (usuarioLogado) {
    // Coloca o nome dentro do span
    document.getElementById("name-user").innerText = usuarioLogado.nome;
}





