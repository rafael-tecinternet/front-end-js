"use strict"
//Selecionando os elementos que serão manipulados
const formulario = document.querySelector("form");
const inputNome = formulario.querySelector("#nome");
const inputEmail = formulario.querySelector("#email");
const inputSenha = formulario.querySelector("#senha");
const medidorSenha = formulario.querySelector("#forca-senha");
const spanErroNome = formulario.querySelector("#erro-nome");
const spanErroEmail = formulario.querySelector("#erro-email");
const spanErroSenha = formulario.querySelector("#erro-senha");
const pResultado = document.querySelector("#resultado");
const itemMinimoCaracteres = formulario.querySelector("#minimo-caracteres");
const itemContemLetra = formulario.querySelector("#contem-letra");
const itemContemNumero = formulario.querySelector("#contem-numero");
const itemContemSimbolo = formulario.querySelector("#contem-simbolo");
/* Flags/Variáveis de sinalização para validação dos campos */
let nomeValido = false;
let emailValido = false;
let senhaValido = false;
/* Função para exibição/tratamento de erros */
function mostrarErro(input, spanErro, mensagem){
    // Define o texto da mensagem do elemento
    spanErro.textContent = mensagem;
    /* Se houver mensagem de erro (ou seja, mensagem não tá vazio) */
    if (mensagem !== "") {
        // Aplica classe de erro, remove classe ok
        input.classList.add("erro");
        input.classList.remove("ok");
    } else {
        // Senão, aplica classe ok, remove classe erro
        input.classList.remove("erro");
        input.classList.add("ok");
    }
}
/* Expressões regulares (RegEx) para validação */
// ^          -> início da string
// [^\s@]     -> um ou mais caracteres que não seja espaço em branco e nem @
// +@         -> @ caractere obrigatório
// [^\s@]     -> um ou mais caracteres que não seja espaço em branco e nem @
// +\.        -> . caractere obrigatório
// [^\s@]     -> um ou mais caracteres que não seja espaço em branco e nem @
// $          -> fim da string
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexLetra = /[a-zA-Z]/; // aceita letras minúsculas/maiúsculas
const regexNumero = /[0-9]/; // aceita números de 0 a 9
const regexSimbolo = /[^A-Za-z0-9]/; // aceita somente símbolos
/* Validações */
inputNome.addEventListener("input", ()=>{
    // Remove o excesso de espaços
    const valor = inputNome.value.trim();
    // Se o campo estiver vazio
    if (valor === "") {
        // Apresenta o erro, sinaliza a flag false e para tudo
        mostrarErro(inputNome, spanErroNome, "Digite seu Nome");
        nomeValido = false;
        return;
    }
    // \s é qualquer espaço (espaço, tab, enter) e + significa um ou mais
    const partes = valor.split(/\s+/);
    // Se a quantidade de partes for abaixo de 2
    if (partes.length < 2) {
        mostrarErro(inputNome, spanErroNome, "Digite nome e sobrenome");
        nomeValido = false;
        return
    }
    // Os dois if foram falsos? Então validação OK
    mostrarErro(inputNome, spanErroNome, "");
    nomeValido = true;
})
inputEmail.addEventListener("input", ()=>{
    const valor = inputEmail.value.trim();
    if (valor === "") {
        mostrarErro(inputEmail, spanErroEmail, "Digite seu e-mail");
        emailValido = false;
        return;
    }
    // Se não cumprir com o padrão determinado na regex
    if (!regexEmail.test(valor)) {
        // Mostre erro, sinalize a flag como false e pare tudo
        mostrarErro(inputEmail, spanErroEmail, "E-mail inválido");
        emailValido = false;
        return;
    }
    mostrarErro(inputEmail, spanErroEmail, "");
    emailValido = true;
})
/* Array de requisitos para senha */
const criteriosSenha = [
    {   // critério da qtd de caracteres mínimo
        elemento: itemMinimoCaracteres,
        teste: valor => valor.length >= 8
    },
    {
        // critério/regex de ter pelo menos uma letra
        elemento: itemContemLetra,
        teste: valor => regexLetra.test(valor)
    },
    {
        // critério/regex de ter pelo menos um número
        elemento: itemContemNumero,
        teste: valor => regexNumero.test(valor)
    },
    {
        // critério/regex de ter pelo menos um símbolo
        elemento: itemContemSimbolo,
        teste: valor => regexSimbolo.test(valor)
    }
];
inputSenha.addEventListener("input", ()=>{
    const valor = inputSenha.value;
    // Contabilizar a força da senha a cada teste bem-sucedido
    let forcaDaSenha = 0;
    // Para cada criterio do array de objetos...
    for(const criterio of criteriosSenha){
        /* Verificamos se cada um passa pelo teste */
        if (criterio.teste(valor)) {   
            /* Se passar, contabiliza +1 */
            forcaDaSenha++;
            // E aplica a classe ok no elemento correspondente
            criterio.elemento.classList.add("ok");
        } else {
            // Senão, remove a classe
            criterio.elemento.classList.remove("ok");
        }
    }
    medidorSenha.value = forcaDaSenha;
    if (valor === "") {
        mostrarErro(inputSenha, spanErroSenha, "Digite uma senha");
        senhaValido = false;
        return;
    }
    if(forcaDaSenha < criteriosSenha.length){
        mostrarErro(inputSenha, spanErroSenha, "A senha ainda não todos os critérios");
        senhaValido = false;
        return;
    }
    mostrarErro(inputSenha, spanErroSenha, "");
    senhaValido = true;
});
const botao = formulario.querySelector("button");
/* Simulação de envio de formulário */
formulario.addEventListener("submit", function(event){
    event.preventDefault();
    /* Disparar as validações no momento de enviar o formulário (bom para segurança/consistência das entradas de dados)*/
    // dispathEvent -> Re-Executar os eventos de validação
    inputNome.dispatchEvent(new Event("input"));
    inputEmail.dispatchEvent(new Event("input"));
    inputSenha.dispatchEvent(new Event("input"));
    if (!nomeValido || !emailValido || !senhaValido) {
        pResultado.textContent = "Corrija os erros antes de enviar.";
        pResultado.classList.add("erro-msg");
        pResultado.classList.remove("sucesso");
        return;
    }
    pResultado.textContent = "Dados enviados com Sucesso!";
    pResultado.classList.add("sucesso");
    pResultado.classList.remove("erro-msg");
    // Desabilitando o botão e os campos do formulário
    botao.disabled = true;
    const campos = [inputNome, inputEmail, inputSenha];
    for (const campo of campos) campo.disabled = true;
});