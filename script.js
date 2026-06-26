// =======================================
// A CIDADE PERDIDA
// Sistema completo da aventura
// =======================================

// Elementos do HTML

const story = document.getElementById("story");
const choices = document.getElementById("choices");
const inventory = document.getElementById("inventory");
const restartBtn = document.getElementById("restart");

// =======================================
// INVENTÁRIO
// =======================================

let playerInventory = [];

// =======================================
// ESTADOS DA AVENTURA
// =======================================

const scenes = {

    inicio: {
        text: `
        Um dia, dentro de um livro da biblioteca da escola,
        você encontra uma carta antiga.

        A carta fala sobre uma misteriosa cidade perdida,
        escondida entre montanhas e florestas.

        Existem duas primeiras pistas.

        Para onde você deseja ir?
        `,

        choices: [
            {
                text: "🌆 Ir para o Rio de Janeiro",
                next: "rio"
            },

            {
                text: "🏖️ Ir para Pernambuco",
                next: "pernambuco"
            }
        ]
    },

    // ===================================
    // RIO
    // ===================================

    rio: {
        text: `
        Você chega ao Rio de Janeiro.

        Subindo o Pico da Tijuca,
        encontra uma nova pista.

        O que deseja fazer?
        `,

        choices: [
            {
                text: "⛰️ Procurar a pista no topo do pico",
                next: "topoPico"
            },

            {
                text: "🏠 Desistir e voltar para casa",
                next: "desistencia"
            }
        ]
    },

    topoPico: {
        text: `
        No topo do Pico da Tijuca você encontra
        uma inscrição apontando que a próxima pista
        está localizada na Amazônia.
        `,

        choices: [
            {
                text: "🌳 Seguir para a Amazônia",
                next: "amazonia"
            }
        ]
    },

    desistencia: {
        text: `
        Você decide desistir da aventura.

        Muitos anos depois ainda se pergunta
        o que teria encontrado.

        ❌ FINAL: Desistência.
        `,

        ending: true
    },

    // ===================================
    // PERNAMBUCO
    // ===================================

    pernambuco: {
        text: `
        Em Pernambuco você visita
        a histórica cidade de Olinda.

        Uma das pistas indica que talvez
        exista um mapa escondido.

        O que deseja fazer?
        `,

        choices: [

            {
                text: "⛪ Investigar igrejas antigas",
                next: "igrejas"
            },

            {
                text: "🏝️ Explorar praias próximas",
                next: "praias"
            }
        ]
    },

    igrejas: {
        text: `
        Dentro das igrejas antigas você encontra
        um mapa escondido atrás de um altar.

        O mapa aponta para a Amazônia.
        `,

        action: () => addItem("🗺️ Mapa Antigo"),

        choices: [
            {
                text: "🌳 Viajar para a Amazônia",
                next: "amazonia"
            }
        ]
    },

    praias: {
        text: `
        Explorando as praias você encontra
        uma caverna escondida.

        Porém, ela termina em um beco sem saída.
        `,

        choices: [
            {
                text: "↩️ Voltar e investigar as igrejas",
                next: "igrejas"
            }
        ]
    },

    // ===================================
    // AMAZÔNIA
    // ===================================

    amazonia: {
        text: `
        Após dias de viagem você chega
        à Amazônia.

        Seguindo as pistas você encontra
        um rio bifurcado.

        Qual caminho deseja seguir?
        `,

        choices: [

            {
                text: "⬅️ Seguir pelo rio da esquerda",
                next: "esquerda"
            },

            {
                text: "➡️ Seguir pelo rio da direita",
                next: "direita"
            }
        ]
    },

    esquerda: {
        text: `
        O rio da esquerda leva você
        até uma cachoeira escondida.

        Próximo dela existem inscrições antigas.
        `,

        action: () => addItem("📜 Inscrições Antigas"),

        choices: [
            {
                text: "🏛️ Explorar a cidade perdida",
                next: "cidade"
            }
        ]
    },

    direita: {
        text: `
        O rio da direita termina
        em uma área pantanosa.

        Não há qualquer sinal da cidade.

        Você precisa retornar.
        `,

        choices: [
            {
                text: "🔄 Retornar e tentar outro caminho",
                next: "amazonia"
            }
        ]
    },

    // ===================================
    // FINAL
    // ===================================

    cidade: {
        text: `
        Seguindo as inscrições,
        você finalmente encontra
        a lendária Cidade Perdida.

        Dentro dela existem construções antigas,
        artefatos esquecidos e muito conhecimento.

        Você decide estudar e preservar
        esse incrível local.

        🏆 FINAL VERDADEIRO:
        Você encontrou a Cidade Perdida!
        `,

        ending: true
    }
};


// =======================================
// CARREGAR CENA
// =======================================

function loadScene(sceneName) {

    const scene = scenes[sceneName];

    story.innerHTML = scene.text;

    choices.innerHTML = "";

    // Executa ações especiais

    if (scene.action) {
        scene.action();
    }

    // Se for final

    if (scene.ending) {

        restartBtn.style.display = "block";

        return;
    }

    restartBtn.style.display = "none";

    // Criar botões

    scene.choices.forEach(choice => {

        const button = document.createElement("button");

        button.innerText = choice.text;

        button.classList.add("choice-btn");

        button.addEventListener("click", () => {

            loadScene(choice.next);

        });

        choices.appendChild(button);

    });

}

// =======================================
// INVENTÁRIO
// =======================================

function addItem(item) {

    if (!playerInventory.includes(item)) {

        playerInventory.push(item);

        updateInventory();
    }
}

function updateInventory() {

    inventory.innerHTML = "";

    if (playerInventory.length === 0) {

        inventory.innerHTML =
            "<p>Nenhum item coletado.</p>";

        return;
    }

    playerInventory.forEach(item => {

        const li = document.createElement("li");

        li.innerText = item;

        inventory.appendChild(li);

    });
}

// =======================================
// REINICIAR JOGO
// =======================================

restartBtn.addEventListener("click", () => {

    playerInventory = [];

    updateInventory();

    loadScene("inicio");

});

// =======================================
// INICIAR JOGO
// =======================================

updateInventory();

loadScene("inicio");
