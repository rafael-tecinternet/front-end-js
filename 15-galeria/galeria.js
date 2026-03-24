"use strict"
const OPCOES = {
    // Configurações para legenda
    captions: true,
    captionSelector: 'self', // Use a própria tag <a> para obter a legenda
    captionType: 'attr', // Obter a legenda por meio de um atributo
    captionsData: 'title', // Obtendo os dados da legenda pelo title
    captionDelay: 1000,
    // Opções diversas
    alertErrorMessage: "Imagem não encontrada, lascou!!! ⛈️",
    download: "Click aqui para baixar a imagem!",
    overlayOpacity: 0.8
};
// Parâmetros de configurações para o SimpleLightbox
const lightbox = new SimpleLightbox('.galeria a', OPCOES);
