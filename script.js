document.addEventListener('DOMContentLoaded', () => {document.addEventListener('DOMContentLoaded', () => {

    const phrases = document.querySelectorAll('.background-phrases span');    const phrases = document.querySelectorAll('.background-phrases span');

        const words = document.querySelectorAll('.love-words span');

    // Función para posicionar aleatoriamente las frases    const centerText = document.querySelector('.center-text');

    function repositionPhrase(phrase) {    const card = document.querySelector('.card');

        const randomY = Math.random() * 80 + 10; // Entre 10% y 90% de la altura    const butterflies = document.querySelectorAll('.butterfly');

        phrase.style.top = `${randomY}%`;

    }    // Función para posicionar aleatoriamente las frases

    function repositionPhrase(phrase) {

    // Posicionar inicialmente todas las frases        const randomY = Math.random() * 80 + 10; // Entre 10% y 90% de la altura

    phrases.forEach(phrase => {        phrase.style.top = `${randomY}%`;

        repositionPhrase(phrase);    }

        

        // Reposicionar cada frase cuando termina su animación    // Posicionar inicialmente todas las frases

        phrase.addEventListener('animationend', () => {    phrases.forEach(phrase => {

            repositionPhrase(phrase);        repositionPhrase(phrase);

        });

    });        // Reposicionar cada frase cuando termina su animación

        phrase.addEventListener('animationend', () => {

    // Efecto de brillo en la tarjeta al hacer hover            repositionPhrase(phrase);

    const card = document.querySelector('.card');        });

    card.addEventListener('mouseover', () => {    });

        card.style.transform = 'scale(1.02)';

        card.style.transition = 'transform 0.3s ease';    // Efecto de brillo en la tarjeta al hacer hover

    });    card.addEventListener('mouseover', () => {

            card.style.transform = 'scale(1.02)';

    card.addEventListener('mouseout', () => {        card.style.transition = 'transform 0.3s ease';

        card.style.transform = 'scale(1)';    });

    });

});    card.addEventListener('mouseout', () => {
        card.style.transform = 'scale(1)';
    });

    // Efecto de brillo al pasar el mouse por las palabras
    words.forEach(word => {
        word.addEventListener('mouseover', () => {
            word.style.transform = 'translateZ(200px) scale(1.2)';
            word.style.transition = 'transform 0.3s ease';
        });

        word.addEventListener('mouseout', () => {
            word.style.transform = '';
        });
    });

    // Añadir efecto de brillo al pasar el mouse (alternativa)
    words.forEach(word => {
        word.addEventListener('mouseover', () => {
            word.style.transform = 'scale(1.2)';
            word.style.transition = 'transform 0.3s ease';
        });

        word.addEventListener('mouseout', () => {
            word.style.transform = 'scale(1)';
        });
    });

    // Efecto de click en la palabra central
    centerText.addEventListener('click', () => {
        centerText.style.transform = 'scale(1.5)';
        setTimeout(() => {
            centerText.style.transform = 'scale(1)';
        }, 300);
    });

    // Card flip animation
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });

    // Random butterfly positions
    butterflies.forEach(butterfly => {
        positionButterfly(butterfly);
    });

    function positionButterfly(butterfly) {
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        butterfly.style.left = `${randomX}%`;
        butterfly.style.top = `${randomY}%`;
    }

    // Reposition butterflies when animation