import images from './images.js';

function renderHomePage() {
  content.innerHTML = '';

const landingImageContainer = document.createElement('div');
landingImageContainer.classList.add('landing-image-container');

const landingTextContainer = document.createElement('div');
landingTextContainer.classList.add('landing-text-container');

const welcomeText = document.createElement('p');
welcomeText.textContent = 'Welcome to Our Café';
welcomeText.classList.add('welcome-text-p');

const quoteUpperText = document.createElement('p');
quoteUpperText.textContent = 'Good Coffee,';
quoteUpperText.classList.add('quote-upper-text-p', 'quote-text-p');

const quoteLowerText = document.createElement('p');
quoteLowerText.textContent = 'Great Moments';
quoteLowerText.classList.add('quote-lower-text-p', 'quote-text-p');

const recomendationUpperText = document.createElement('p');
recomendationUpperText.textContent = 'Savor handcrafted coffee, fresh pastries, and cozy vibes.';
recomendationUpperText.classList.add('recomendation-upper-text-p', 'recomendation-text-p');

const recomendationLowerText = document.createElement('p');
recomendationLowerText.textContent = 'Your perfect daily escape.';
recomendationLowerText.classList.add('recomendation-lower-text-p', 'recomendation-text-p');

const viewMenuBtn = document.createElement('button');
viewMenuBtn.textContent = 'View Our Menu';
viewMenuBtn.classList.add('view-menu-btn');

landingTextContainer.append(welcomeText, quoteUpperText, quoteLowerText, recomendationUpperText, recomendationLowerText, viewMenuBtn);
landingImageContainer.appendChild(landingTextContainer); 
const whyChooseUsContainer = document.createElement('div');
whyChooseUsContainer.classList.add('why-choose-us-container');

const whyChooseUsIntroContainer = document.createElement('div');
whyChooseUsIntroContainer.classList.add('why-choose-us-intro-container');

const whyChooseUsIntroSvg = document.createElement('img');
whyChooseUsIntroSvg.src = images.coffeeBeansIcon;
whyChooseUsIntroSvg.alt = 'Coffee Beans Icon';
whyChooseUsIntroSvg.classList.add('why-choose-us-intro-svg');

const whyChooseUsIntroHigerText = document.createElement('h2');
whyChooseUsIntroHigerText.textContent = 'Why Choose Us?';
whyChooseUsIntroHigerText.classList.add('why-choose-us-intro-higer-text', 'why-choose-us-intro-text');

const whyChooseUsIntroLowerText = document.createElement('p');
whyChooseUsIntroLowerText.textContent = 'We are passionate about quality, comfort, and creating memorable moments for every guest.';
whyChooseUsIntroLowerText.classList.add('why-choose-us-intro-lower-text', 'why-choose-us-intro-text');

content.append(landingImageContainer, whyChooseUsContainer);

};

export default renderHomePage;