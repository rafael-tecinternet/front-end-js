"use strict"
import { mostrarErro } from "./funcoes.js";
const formulario = document.querySelector("form");
const inputCep = formulario.querySelector("#cep");
const divGrupoEndereco = formulario.querySelector("#grupo-endereco");
const inputLogradouro = divGrupoEndereco.querySelector("#logradouro");
const inputBairro = divGrupoEndereco.querySelector("#bairro");
const inputCidade = divGrupoEndereco.querySelector("#cidade");
const inputEstado = divGrupoEndereco.querySelector("#estado");
const spanErroCep = formulario.querySelector("#erro-cep");
const pResultado = formulario.querySelector("#resultado");
inputCep.addEventListener("input", ()=>{
    // Manter a div escondida enquanto qualquer coisa for digitada
    divGrupoEndereco.hidden = true;
    // Deixar o resultado sem formatação
    pResultado.classList.remove("sucesso", "nao-encontrado");
    pResultado.textContent = "";
    // \D  -> captura somente de dígitos numériocos
    // /g  -> indica que o padrão é global (ou seja, vale para tudo que for digitado)
    let cepSomenteNumeros = inputCep.value.replace(/\D/g, "");
    /* Permitir a entrada de somente 8 dígitos 
    slice(0, 8) 
    -> 0 é o ponto de partida do valor a ser "cortado"
    -> 8 é a quantidade total de caracteres (mas sem incluir o 8) */
    cepSomenteNumeros = cepSomenteNumeros.slice(0, 8);
    /* Máscara (aplicar o hífen) */
    let cepComMascara;
    // Parte 1: montar a máscara
    // Aqui checamos a primeira parte do cep (5 primeiros dígitos)
    if (cepSomenteNumeros.length > 5) {
        // E colocamos o hifen entre os 5 primeiros e os 3 útimos
        cepComMascara = cepSomenteNumeros.slice(0, 5) + "-" + cepSomenteNumeros.slice(5);
    } else {
        // Sendo antes dos 5 primeiros, mantemos apenas os números
        cepComMascara = cepSomenteNumeros;
    }
    // Parte 2: aplicar a máscara no campo (HTML)
    inputCep.value = cepComMascara;
    /* Validações */
    if (cepSomenteNumeros === "") {
        mostrarErro(inputCep, spanErroCep, "Digite um CEP.");
        return;
    } 
    if (cepSomenteNumeros.length !== 8) {
        mostrarErro(inputCep, spanErroCep, "CEP deve ter 8 números.");
        return;
    }
    mostrarErro(inputCep, spanErroCep, "");
    // Começar a buscar o CEP...
    buscarCep(cepSomenteNumeros);
});
async function buscarCep(cep){
    const img = document.createElement('img');
    img.src = 'js/Eclipse@1x-0.4s-205px-205px.gif'
    pResultado.appendChild(img);
    // Montando a URL com o CEP para consulta na API
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    try {
        // Abrir uma comunicação com a API, passando o CEP em uma URL especial
        // Aguardar a resposta da API
        const resposta = await fetch(url);
        // Resposta veio? Transformar os dados em formato de objeto JSON
        const dados = await resposta.json();
        console.log(dados);
        // se o CEP não foi encontrado(ou seja, tem a prop erro em dados)
        if (dados.erro) { // ou -> dados.erro == `true`
            pResultado.textContent = "CEP não encontrado. ☹️";
            pResultado.classList.add("nao-encontrado");
            divGrupoEndereco.hidden = true;
            return;
        }
        // Colocar os dados primeiro
        /* inputLogradouro.value = dados.logradouro;
        inputBairro.value = dados.bairro;
        inputCidade.value = dados.localidade;
        inputEstado.value = dados.uf; */
        // Apresentar os dados no HTML
        // Desestruturação de objetos
        const {logradouro, bairro, localidade, uf} = dados;
        inputLogradouro.value = logradouro;
        inputBairro.value = bairro;
        inputCidade.value = localidade;
        inputEstado.value = uf;
        // Exibimos a div dos campos de endereço
        divGrupoEndereco.hidden = false;
        // Dando feedback positivo (cep/endereço encontrado)
        pResultado.textContent = "CEP encontrado! 😁"
        pResultado.classList.add("sucesso");
    } catch(erro){
        // Tratar eventuais erros
        console.error("Erro ao buscar o CEP:" +erro);
        pResultado.textContent = "Erro ao buscar o CEP";
        pResultado.classList.add("nao-encontrado");
    }
};

