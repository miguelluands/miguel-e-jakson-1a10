let numerosecreto = Math.floor(Math.random() * 10) +1;

function verificar() {

let palpite = document.getElementById("inputNumero").value;
let mensagem = document.getElementById("mensagem");

if (palpite == numerosecreto) {
    mensagem.innerText = "🎉 você acertou!";
} else if (palpite < numerosecreto) {
    mensagem.innerText = "tente um numero maior!";
} else {
    mensagem.innerText = "tente um numero menor!";
} 
}


