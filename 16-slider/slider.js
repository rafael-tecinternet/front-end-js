"use strict"
// ParÂmetros de configuração
const opcoes = {
    type: 'loop',
    autoplay: true,
    pauseOnHover: false,
    arrows: false,
    pagination: false,
    interval: 2500,
    // Ativando modo responsivo
    perPage: 3,
    gap: "1rem",
    breakpoints: {
        800: {
            perPage: 2
        },
        708: {
            perPage: 1
        }
    }
};
// Criando objeto slider
const slider = new Splide( '.splide', opcoes );
// Montando/Executando o slider
slider.mount();