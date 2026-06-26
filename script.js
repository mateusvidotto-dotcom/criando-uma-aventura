const story = document.getElementById("story");
const choices = document.getElementById("choices");
const inventory = document.getElementById("inventory");
const energyUI = document.getElementById("energy");
const reputationUI = document.getElementById("reputation");
const chapterUI = document.getElementById("chapter");
const progressBar = document.getElementById("progress-bar");
const warningBox = document.getElementById("warning-box");
const glow = document.querySelector(".background-glow");

let energy = 100;
let reputation = 0;
let chapter = 1;
let progress = 0;

let items = [];

function addItem(item){

    if(!items.includes(item)){

        items.push(item);

        renderInventory();
    }
}

function renderInventory(){

    inventory.innerHTML="";

    items.forEach(item=>{

        inventory.innerHTML+=`<li>${item}</li>`;
    });
}

function updateUI(){

    energyUI.textContent=energy;
    reputationUI.textContent=reputation;
    chapterUI.textContent=chapter;

    progressBar.style.width=progress+"%";
}

function setGlow(type){

    glow.className="background-glow";

    glow.classList.add(type);
}

const scenes={

inicio:{

text:`
Você encontra um diário antigo escondido
na biblioteca da escola.

Dentro dele existe um mapa incompleto.

No verso está escrito:

"Somente os persistentes encontrarão a Cidade Perdida."
`,

choices:[

{
text:"Seguir para o Rio de Janeiro",
next:"rio"
},

{
text:"Investigar Pernambuco",
next:"pernambuco"
}

]

},

rio:{

text:`
No Pico da Tijuca uma forte tempestade começa.

Você percebe uma trilha desconhecida.
`,

warning:"⚠️ A trilha pode ser perigosa.",

choices:[

{
text:"Seguir a trilha",
effect:()=>{

energy-=20;
progress+=15;

setGlow("glow-danger");

},

next:"caverna"
},

{
text:"Voltar",
next:"inicio"
}
]
},

caverna:{

text:`
Dentro da caverna você encontra
um antigo medalhão indígena.
`,

choices:[

{
text:"Pegar medalhão",
effect:()=>{

addItem("🏅 Medalhão Sagrado");

reputation+=20;
progress+=15;

setGlow("glow-mystery");

},

next:"amazonia"
}
]
},

pernambuco:{

text:`
Em Olinda você encontra inscrições
em uma igreja abandonada.
`,

choices:[

{
text:"Decifrar inscrições",
effect:()=>{

reputation+=10;
chapter=2;
progress+=20;

},

next:"amazonia"
}
]
},

amazonia:{

text:`
Na Amazônia você encontra um rio bifurcado.

Uma voz misteriosa ecoa:

"Escolha sabiamente..."
`,

warning:"⚠️ Uma escolha errada poderá custar energia.",

choices:[

{
text:"Rio da esquerda",
effect:()=>{

energy-=10;

setGlow("glow-mystery");

},

next:"cidade"
},

{
text:"Rio da direita",
effect:()=>{

energy-=40;

setGlow("glow-danger");

},

next:"pantano"
}
]
},

pantano:{

text:`
Você fica preso em um pântano.

Depois de horas consegue escapar,
mas está extremamente cansado.
`,

choices:[

{
text:"Continuar mesmo exausto",
effect:()=>{

energy-=30;

},

next:"cidade"
}
]
},

cidade:{

text:`
Você finalmente encontra a Cidade Perdida.

Ruínas gigantes revelam segredos
de uma civilização esquecida.

Você se torna o maior explorador da história.
🏆
`,

effect:()=>{

progress=100;

setGlow("glow-victory");
},

ending:true
}

};

function loadScene(sceneName){

    const scene=scenes[sceneName];

    story.innerHTML=scene.text;

    choices.innerHTML="";

    warningBox.innerHTML=scene.warning || "";

    if(scene.effect)
        scene.effect();

    updateUI();

    if(scene.ending){

        choices.innerHTML=
        `<h2>Fim da aventura</h2>`;

        return;
    }

    scene.choices.forEach(choice=>{

        const btn=document.createElement("button");

        btn.className="choice";

        btn.innerText=choice.text;

        btn.onclick=()=>{

            if(choice.effect)
                choice.effect();

            loadScene(choice.next);

        };

        choices.appendChild(btn);
    });

    if(energy<=0){

        story.innerHTML=
        "Você ficou sem energia e não conseguiu continuar.";

        choices.innerHTML="";
    }
}

document.getElementById("restart")
.addEventListener("click",()=>{

location.reload();

});

loadScene("inicio");
