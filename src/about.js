import images from './images.js';

export function createElement(tag, className, text) {
    const element = document.createElement(tag);
    
    if (className) element.classList.add(className);

    if (text) element.textContent = text;

    return element
}

export function createInput(type, className, placeholder) {
    const element = document.createElement('input');
    element.type = type;
    element.classList.add(className);
    element.placeholder = placeholder;
}

export function renderAboutOurCafePage(content) {
    content.innerHTML = '';

    const aboutOurCafeContainer = createElement('div', 'about-our-cafe-container');

    const aboutOurCafeContent = createElement('div', 'about-our-cafe-content');

    const aboutOurCafeH2 = createElement('h2', 'about-our-cafe-h2', 'About Our Café');

    const aboutOurCafeQuoteContainer  = createElement('div', 'about-our-cafe-quote-container');

    const aboutOurCafeQuoteHigherH1 = createElement('h1', 'about-our-cafe-quote-text-h1', 'A Place Where')
    const aboutOurCafeQuoteLowerH1 = createElement('h1', 'about-our-cafe-quote-text-h1', 'Good Moments Begin');

    const aboutOurCafeDescriptionContainer = createElement('div', 'about-our-cafe-description-container');

    const aboutOurCafeDescription = createElement('p', 'about-our-cafe-description', 'Our café was born from a simple idea: to bring people together over great coffee, delicious food, and a cozy atmosphere');

    const aboutOurCafeBtn = createElement('button', 'about-our-cafe-btn', 'Our Story');

    aboutOurCafeQuoteContainer.append(aboutOurCafeQuoteHigherH1, aboutOurCafeQuoteLowerH1);

    aboutOurCafeDescriptionContainer.appendChild(aboutOurCafeDescription);

    aboutOurCafeContent.append(aboutOurCafeH2, aboutOurCafeQuoteContainer, aboutOurCafeDescriptionContainer, aboutOurCafeBtn);

    aboutOurCafeContainer.appendChild(aboutOurCafeContent);

    content.appendChild(aboutOurCafeContainer);
}

export function renderAboutOurCafeFirstPartPage(content) {
    content.innerHTML = '';
}