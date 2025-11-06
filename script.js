const luzVermelha = document.getElementById("Vermelho");
const luzAmarela = document.getElementById("Amarela");
const luzVerde = document.getElementById("Verde");

const BtnVermelho = document.getElementById("BtnVermelho");
const BtnAmarela = document.getElementById("BtnAmarela");
const BtnVerde = document.getElementById("BtnVerde");
const BtnAuto = document.getElementById("BtnAuto");
const BtnParar = document.getElementById("BtnParar");

let intervalo;

function limpar() {
    luzVermelha.className = 'luz';
    luzAmarela.className = 'luz';
    luzVerde.className = 'luz';
}

function acenderVermelho() {
    limpar();
    luzVermelha.classList.add("acesa", "Vermelho");
}

function acenderAmarela() {
    limpar();
    luzAmarela.classList.add("acesa", "Amarela");
}

function acenderVerde() {
    limpar();
    luzVerde.classList.add("acesa", "Verde");
}

function ModoAuto() {
    limpar();
    let estado = 0;
    intervalo = setInterval(() => {
        if (estado === 0) acenderVermelho();
        else if (estado === 1) acenderAmarela();
        else if (estado === 2) acenderVerde();
        estado = (estado + 1) % 3;
    }, 1000);
}

function parar() {
    clearInterval(intervalo);
    limpar();
}

// Conecta os botões às funções
BtnVermelho.onclick = acenderVermelho;
BtnAmarela.onclick = acenderAmarela;
BtnVerde.onclick = acenderVerde;
BtnAuto.onclick = ModoAuto;
BtnParar.onclick = parar;
