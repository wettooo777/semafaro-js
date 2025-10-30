const luzVermelha = documen.getElementById("vermelho");
const luzAmarela = documen.getElementById("Amarela");
const luzVerde = documen.getElementById("verde");

const BtnVermelho = document.getElementById("BtnVermelho");
const BtnAmarela = document.getElementById("BtnAmarela");
const BtnVerde = document.getElementById("BtnVerde");
const BtnAuto = document.getElementById("BtnAuto");
const BtnParar = document.getElementById("BtnParar");

let intervalo;

function limpar(){
    luzVermelha.className = 'luz';
    luzAmarela.className = 'luz';
    luzVerde.className = 'luz';
}

function acederVermelho(){
    limpar()
    luzVermelha.classList.add ("acesa","Vermelha");
}

function acederAmarela(){
    limpar()
    luzAmarela.classList.add ("acesa","Amarela");
}

function acederVerde(){
    limpar()
    luzVerde.classList.add ("acesa","Verde");
}

function ModoAuto(){
    limpar();
    let estado =0;
    
    
}
