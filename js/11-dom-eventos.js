"use strict"
/* Exemplo 1: Selecionando os elementos */
const pValor = document.querySelector("#valor"); 
const buttonSomar = document.querySelector("#somar"); 
const buttonSubtrair = document.querySelector("#subtrair");
let contador = 0;
buttonSubtrair.disabled = true;
// Monitorar o evento de clique nos botões (note o uso de outra função interna, chamada de Função CALLBACK)
buttonSomar.addEventListener("click", () => {
    contador++;
    pValor.textContent = contador;
    //Habilitamos quando começa a somar
    buttonSubtrair.disabled = false;
});
buttonSubtrair.addEventListener("click", () => {
    // Impedindo contador negativo
    if (contador > 0 ) contador--;
    // Exibindo valor no HTML 
    pValor.textContent = contador;
    // Zerou o contador? Desabilita o botão subtrair
    if ( contador === 0) buttonSubtrair.disabled = true;
});
/* Exemplo 2 */
const buttomMostrarEsconder = document.querySelector(".mostrar-esconder");
const pTexto = document.querySelector(".texto");
buttomMostrarEsconder.addEventListener("click", () => {
    pTexto.classList.toggle("oculto")
    /* if (pTexto.classList.toggle("oculto")){
        buttomMostrarEsconder.textContent = "Mostrar"
    } else { 
        buttomMostrarEsconder.textContent = "Esconder" 
    }  */
    // Solução 1: Analisando o conteúdo/texto do botão   
   /*  if (buttomMostrarEsconder.textContent === "Esconder"){
        buttomMostrarEsconder.textContent = "Mostrar"
    } else { 
        buttomMostrarEsconder.textContent = "Esconder" 
    }  */
    //Solução 2: Analisando se a classe está aplicada no texto
    if (pTexto.classList.contains("oculto")) {
        buttomMostrarEsconder.textContent = "Mostrar"
    } else {
        buttomMostrarEsconder.textContent = "Esconder"
    }   
});
/* Exemplo 3 */
const imgFoto = document.querySelector("#foto");
const botoesDeFoto = document.querySelectorAll("[data-imagem]");
//  Percorremos o NodeList (array) dos botões
for(const botao of botoesDeFoto){
    // E adicionamos o listener de evento para cada um
    botao.addEventListener("click", ()=>{
        // Lendo o atributo com getAttribute (funciona oara QUALQUER atributo)
        //const imagem = botao.getAttribute("data-imagem");
        // Lendo através da propriedade dataset (jeito moderno)
        const imagem = botao.dataset.imagem;
        const textoAlt = botao.dataset.alt;
        // Definir os novos valores para o img foto acessando diretamente os atributos
        /* imgFoto.src = imagem;
        imgFoto.alt = textoAlt; */
        // Usando setAttribute7
        imgFoto.setAttribute("src", imagem);
        imgFoto.setAttribute("alt", textoAlt);
        console.log(imagem);
        console.log(textoAlt);  
    });
}
/* Exemplo 4 */
const textareaMensagem = document.querySelector("#mensagem");
const spanContadorCaracters = document.querySelector("#contador");
const spanContadorRegressivo = document.querySelector("#regressivo")
// Guardando o CSS original
const estiloInicial = spanContadorCaracters.style.border;
textareaMensagem.addEventListener("input", function(){
    // Capturando durante a digitação a qtd digitada de caracters
    let totalCaracteres = textareaMensagem.value.length;
    // Exibindo a contagem
    spanContadorCaracters.textContent = totalCaracteres;
    // Contagem Regressiva
    let limiteMaximo = 100;
    const contagemRegressiva = limiteMaximo - totalCaracteres;
    spanContadorRegressivo.textContent = contagemRegressiva;
    if(totalCaracteres >= 100){
        spanContadorCaracters.classList.add("excesso");
        textareaMensagem.style.border = "solid 4px red";
        textareaMensagem.style.background = "pink";
    } else {
        spanContadorCaracters.classList.remove("excesso");
        textareaMensagem.style.border = estiloInicial; // ou ""
        textareaMensagem.style.background = "transparent";
    }  
});
/* Exemplo 5: */
const pTeclaPressionada = document.querySelector("#tecla b");
document.addEventListener("keyup", function(event){
    // event é um objeto que contém todas as informações do evento do teclato
    const teclaUsada = event.key; // Aqui, acessamos a tecla em si
    pTeclaPressionada.textContent = teclaUsada;
    if (teclaUsada === "a") {
        pTeclaPressionada.style.background = "yellow"
    } else {
        pTeclaPressionada.style.background = "transparent"
    }
});
/* Exemplo 6: */
// Neste exemplo, selecionamos o "grupo de elementos" (div) via document
const divRelacaoTarefas = document.querySelector("#relacao-de-tarefas")
// E em seguida, a partir deste grupo, selecionamos seus elementos internos internos, bom para performace!
const inputTarefa = divRelacaoTarefas.querySelector("#tarefa");
const spanTotalTarefas = divRelacaoTarefas.querySelector("#total");
const botaoAdicionar = divRelacaoTarefas.querySelector("#adicionar");
const listaTarefas = divRelacaoTarefas.querySelector("#lista");
botaoAdicionar.addEventListener("click", function(){
    // Capturar o valor digitado
    let textoTarefa = inputTarefa.value;
    // Se a tarefa estiver vazia, interrompa a função 
    if (textoTarefa === "") return;
    // Criar um elemento para cada tarefa da lista
    let item = document.createElement("li");
    // Adicionando o conteúdo ao novo item criado
    item.textContent = textoTarefa;
    // Permitindo o recebimento de foco via teclado (navegação)
    item.tabIndex = 0
    // Adicionando o elemento à lista
    listaTarefas.appendChild(item);
    // Atualizar a contagem de tarefas, usamos o children é uma prop. que dá acesso aos elementros dentro da lista
    spanTotalTarefas.textContent = listaTarefas.children.length;
    // Limpar o campo 
    inputTarefa.value = "";
    inputTarefa.focus();
    // Detectando o click em cada item e marcando como concluido/feito
    item.addEventListener("click", function(){
        item.classList.toggle("feito");
    });
    item.addEventListener("keydown", function(event){
        if(event.key === "Enter" || event.key === " " || event.keycode === 32){
            item.classList.toggle("feito");
        }
    })
});
// Mapeamento de evento: detecta o enter e mapeia a execução do click no botão
document.addEventListener("keyup", function(event){
    if (event.key === "Enter") botaoAdicionar.click(); 
})
/* Exemplo 7: */
const barraProgresso = document.querySelector("#barra");
const botaoCarregar = document.querySelector("#carregar");
const botaoLimpar = document.querySelector("#limpar");
botaoCarregar.addEventListener("click", function(){
    barraProgresso.value += 10;
    if(barraProgresso.value >= 100) barraProgresso.classList.add("concluido"); 
})
botaoLimpar.addEventListener("click", function(){
    barraProgresso.value = 0;
    barraProgresso.classList.remove("concluido");
})
/* Exemplo 8: */
const formulario = document.querySelector("#form-exemplo");
const inputNome = formulario.querySelector("#nome");
const inputIdade = formulario.querySelector("#idade");
const psaida = document.querySelector("#saida");
//Usamos o evento submit para acionamento do formulário
formulario.addEventListener("submit", function(event){
    // Anulando o comportamento padrão do formulário
    event.preventDefault();
    // Capturando os dados digitados
    const nome = inputNome.value.trim();
    // Atenção: JS recebe tudo com STRING, inclusive inputs numéricos, portanto não se esqueça de transformar/converter usando Number()
    const idade = Number(inputIdade.value); //transforma em número
    // Validação manual
    if(nome === ""){
        psaida.textContent = "Por favor preencha o nome."
        return;
    }
    // is Not a Number
    if(isNaN(idade) || idade < 0 || idade > 120 || idade == ""){
        psaida.textContent = "Por favor, preencha idade entre 0 e 120."
        return;
    }
    psaida.textContent = `Olá ${nome}! Legal, você tem ${idade} anos!`;
    /* console.log(nome, idade);
    console.log(typeof nome, typeof idade); */
    formulario.reset(); // Limpar TODOS os campos
    inputNome.focus();   
});


/* Exemplo 9: */
const inputSenha = document.querySelector("#senha");
const botaoMostrar = document.querySelector("#mostrar-senha");
// Evento pointerdown/pointerup/pointerleave funcionam pra mouse e toque/dedo
botaoMostrar.addEventListener("pointerdown", function(){
    inputSenha.type = "text";
    botaoMostrar.textContent = "🙈 ocultar"
});
function password (){
    inputSenha.type = "password";
    botaoMostrar.textContent = "👁️ mostrar"
}
botaoMostrar.addEventListener("pointerup",  password);

botaoMostrar.addEventListener("pointerleave", password);