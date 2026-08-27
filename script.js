const API_URL = "http://localhost:8080/api/perguntar";

const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");

const newChatButton = document.getElementById("newChatButton");
const clearChatButton = document.getElementById("clearChatButton");
const themeButton = document.getElementById("themeButton");


// =====================================================
// ENVIAR PERGUNTA
// =====================================================

async function enviarPergunta() {

    const pergunta = userInput.value.trim();

    if (pergunta === "") {
        return;
    }

    adicionarMensagem(pergunta, "user");

    userInput.value = "";

    sendButton.disabled = true;

    const digitando = mostrarDigitando();

    try {

        const resposta = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                pergunta: pergunta
            })
        });

        digitando.remove();

        if (!resposta.ok) {
            throw new Error(
                "Erro HTTP: " + resposta.status
            );
        }

        const dados = await resposta.json();

        console.log("Resposta do servidor:", dados);

        if (!dados.resposta) {

            adicionarMensagem(
                "A IA não retornou uma resposta.",
                "ai"
            );

            return;
        }

        adicionarMensagem(
            dados.resposta,
            "ai"
        );

    } catch (erro) {

        console.error("Erro:", erro);

        digitando.remove();

        adicionarMensagem(
            "❌ Não foi possível conectar com a IA. Verifique se o IntelliJ está rodando.",
            "ai"
        );

    } finally {

        sendButton.disabled = false;

        userInput.focus();
    }
}


// =====================================================
// ADICIONAR MENSAGEM
// =====================================================

function adicionarMensagem(texto, tipo) {

    const message = document.createElement("div");

    message.classList.add(
        "message",
        tipo
    );

    const avatar = document.createElement("div");

    avatar.classList.add("avatar");

    avatar.textContent =
        tipo === "ai" ? "🤖" : "👤";


    const bubble = document.createElement("div");

    bubble.classList.add("bubble");

    bubble.textContent = texto;

    bubble.style.whiteSpace = "pre-wrap";


    message.appendChild(avatar);
    message.appendChild(bubble);

    messages.appendChild(message);


    messages.scrollTop =
        messages.scrollHeight;
}


// =====================================================
// IA DIGITANDO
// =====================================================

function mostrarDigitando() {

    const message = document.createElement("div");

    message.classList.add(
        "message",
        "ai"
    );


    const avatar = document.createElement("div");

    avatar.classList.add("avatar");

    avatar.textContent = "🤖";


    const bubble = document.createElement("div");

    bubble.classList.add("bubble");


    const typing = document.createElement("div");

    typing.classList.add("typing");


    for (let i = 0; i < 3; i++) {

        const ponto =
            document.createElement("span");

        typing.appendChild(ponto);
    }


    bubble.appendChild(typing);

    message.appendChild(avatar);

    message.appendChild(bubble);

    messages.appendChild(message);


    messages.scrollTop =
        messages.scrollHeight;


    return message;
}


// =====================================================
// BOTÃO ENVIAR
// =====================================================

sendButton.addEventListener(
    "click",
    enviarPergunta
);


// =====================================================
// ENTER PARA ENVIAR
// =====================================================

userInput.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            enviarPergunta();
        }
    }
);


// =====================================================
// NOVA CONVERSA
// =====================================================

newChatButton.addEventListener(
    "click",
    function () {

        messages.innerHTML = "";

        adicionarMensagem(
            "Olá! 👋\n\nEu sou o Meu IA.\n\nFaça uma pergunta para começar!",
            "ai"
        );

        userInput.focus();
    }
);


// =====================================================
// LIMPAR CONVERSA
// =====================================================

clearChatButton.addEventListener(
    "click",
    function () {

        messages.innerHTML = "";

        adicionarMensagem(
            "Conversa limpa! 🧹\n\nFaça uma nova pergunta.",
            "ai"
        );

        userInput.focus();
    }
);


// =====================================================
// MUDAR TEMA
// =====================================================

themeButton.addEventListener(
    "click",
    function () {

        document.body.classList.toggle("dark");

        if (
            document.body.classList.contains("dark")
        ) {

            themeButton.textContent =
                "☀️ Modo claro";

        } else {

            themeButton.textContent =
                "🌙 Mudar tema";
        }
    }
);