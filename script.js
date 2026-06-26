"use strict";

/* ========================================= */
/* ELEMENTOS DOM */
/* ========================================= */

const storyEl = document.getElementById("story-text");
const choicesEl = document.getElementById("choices-container");

const energyEl = document.getElementById("energy");
const reputationEl = document.getElementById("reputation");
const chapterEl = document.getElementById("chapter");

const progressEl = document.getElementById("progress-fill");

const inventoryEl = document.getElementById("inventory-list");

const warningEl = document.getElementById("warning-box");

const saveBtn = document.getElementById("saveBtn");
const restartBtn = document.getElementById("restartBtn");

/* ========================================= */
/* ESTADO GLOBAL */
/* ========================================= */

const state = {

    energy:100,
    reputation:0,
    chapter:1,
    progress:0,

    inventory:[]
};

/* ========================================= */
/* CENAS */
/* ========================================= */

const scenes = {

    start:{

        text:`
Durante uma tarde chuvosa na biblioteca da escola,
você encontra um livro antigo.

Dentro dele existe um mapa misterioso.

No verso está escrito:

"Somente os persistentes encontrarão a Cidade Perdida."
        `,

        choices:[

            {
                text:"Investigar o Rio de Janeiro",
                next:"rio"
            },

            {
                text:"Viajar para Pernambuco",
                next:"pernambuco"
            }
        ]
    },

    rio:{

        text:`
Você chega ao Pico da Tijuca.

Uma trilha desconhecida surge entre a neblina.
        `,

        warning:"⚠️ A trilha parece perigosa.",

        choices:[

            {

                text:"Seguir pela trilha",

                effect:()=>{

                    state.energy -= 15;
                    state.progress += 20;

                },

                next:"caverna"
            },

            {

                text:"Retornar",

                next:"start"
            }
        ]
    },

    pernambuco:{

        text:`
Em Olinda você descobre inscrições antigas
escondidas dentro de uma igreja abandonada.
        `,

        choices:[

            {

                text:"Decifrar símbolos",

                effect:()=>{

                    state.reputation += 15;
                    state.chapter = 2;
                    state.progress += 20;

                },

                next:"amazonia"
            }
        ]
    },

    caverna:{

        text:`
No interior da caverna você encontra um medalhão dourado.
        `,

        choices:[

            {

                text:"Pegar medalhão",

                effect:()=>{

                    addItem("🏅 Medalhão Sagrado");

                    state.reputation += 30;
                    state.progress += 20;

                },

                next:"amazonia"
            }
        ]
    },

    amazonia:{

        text:`
Você chega à Amazônia.

Dois rios aparecem à sua frente.
        `,

        warning:"⚠️ Escolha cuidadosamente.",

        choices:[

            {

                text:"Rio Esquerdo",

                effect:()=>{

                    state.energy -= 10;

                },

                next:"city"
            },

            {

                text:"Rio Direito",

                effect:()=>{

                    state.energy -= 40;

                },

                next:"swamp"
            }
        ]
    },

    swamp:{

        text:`
Você cai em um pântano e quase perde a vida.
        `,

        choices:[

            {

                text:"Continuar",

                effect:()=>{

                    state.energy -= 20;

                },

                next:"city"
            }
        ]
    },

    city:{

        text:`
Você encontrou a Cidade Perdida.

As ruínas revelam segredos esquecidos.

🏆 FINAL VERDADEIRO
        `,

        ending:true
    }

};

/* ========================================= */
/* INVENTÁRIO */
/* ========================================= */

function addItem(item){

    if(!state.inventory.includes(item)){

        state.inventory.push(item);

        renderInventory();
    }
}

function renderInventory(){

    inventoryEl.innerHTML="";

    state.inventory.forEach(item=>{

        const li=document.createElement("li");

        li.textContent=item;

        inventoryEl.appendChild(li);
    });
}

/* ========================================= */
/* UI */
/* ========================================= */

function updateUI(){

    energyEl.textContent=state.energy;
    reputationEl.textContent=state.reputation;
    chapterEl.textContent=state.chapter;

    progressEl.style.width=
    `${state.progress}%`;
}

/* ========================================= */
/* CENAS */
/* ========================================= */

function loadScene(sceneName){

    const scene=scenes[sceneName];

    storyEl.innerHTML=scene.text;

    warningEl.innerHTML=
    scene.warning || "";

    choicesEl.innerHTML="";

    updateUI();

    if(scene.ending){

        choicesEl.innerHTML=
        `<h2>Fim da Jornada</h2>`;

        return;
    }

    scene.choices.forEach(choice=>{

        const btn=document.createElement("button");

        btn.classList.add("choice-btn");

        btn.textContent=choice.text;

        btn.addEventListener("click",()=>{

            if(choice.effect){

                choice.effect();
            }

            if(state.energy<=0){

                storyEl.innerHTML=
                "Você ficou sem energia.";

                choicesEl.innerHTML="";

                return;
            }

            loadScene(choice.next);

        });

        choicesEl.appendChild(btn);
    });
}

/* ========================================= */
/* SAVE */
/* ========================================= */

saveBtn.addEventListener("click",()=>{

    localStorage.setItem(
        "cidadePerdidaSave",
        JSON.stringify(state)
    );

    alert("Jogo salvo.");
});

/* ========================================= */

restartBtn.addEventListener("click",()=>{

    localStorage.removeItem(
        "cidadePerdidaSave"
    );

    location.reload();
});

/* ========================================= */

window.addEventListener("load",()=>{

    const save=
    localStorage.getItem("cidadePerdidaSave");

    if(save){

        Object.assign(
            state,
            JSON.parse(save)
        );

        renderInventory();
        updateUI();
    }

    loadScene("start");
});
