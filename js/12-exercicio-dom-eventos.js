"use strict"
const formulario = document.querySelector("#formulario");
const labelNota1 = formulario.querySelector("#nota1");
const labelNota2 = formulario.querySelector("#nota2");
const pMedia = document.querySelector("#media");
const pSituacao = document.querySelector("#situacao");
const divResultados = document.querySelector(".resultados");
formulario.addEventListener("submit", (event)=>{
    event.preventDefault();
    const nota1 = Number(labelNota1.value);
    const nota2 = Number(labelNota2.value);
    const media = calcularMedia(nota1, nota2);
    const resultado = situacao(media);
    resultados(resultado);
});
function calcularMedia(nota1, nota2){
    return (nota1 + nota2) / 2;
}
function situacao(media){
    let situacao = " ";
    if(media >= 6){
        situacao = "Aprovado";
    } else {
        situacao = "reprovado";
    }
    pMedia.textContent = `Média: ${media}`;
    pSituacao.textContent = `Situação: ${situacao}`;
    return situacao;
}
function resultados(resultado){
    if(resultado === "Aprovado"){
        divResultados.classList.add("aprovado");
    } else {
        divResultados.classList.remove("aprovado");
        divResultados.classList.add("reprovado");
    }
}