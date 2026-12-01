import images from './images.js';
import { menuItems } from './menu.js'

function renderLandingImage() {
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

return landingImageContainer;
}

function renderWhyChooseUs() {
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

const whyChooseUsAboutContainer = document.createElement('div');
whyChooseUsAboutContainer.classList.add('why-choose-us-about-container');

const whyChooseUsAboutCoffeeQualityContainer = document.createElement('div');
whyChooseUsAboutCoffeeQualityContainer.classList.add('why-choose-us-about-coffee-quality-container');

const whyChooseUsAboutCoffeeImageContainer = document.createElement('div');
whyChooseUsAboutCoffeeImageContainer.classList.add('why-choose-us-about-coffee-image-container');

const whyChooseUsAboutCoffeeImage = document.createElement('img');
whyChooseUsAboutCoffeeImage.src = images.coffeeCupImage;
whyChooseUsAboutCoffeeImage.alt = 'Coffee Cup Image';
whyChooseUsAboutCoffeeImage.classList.add('why-choose-us-about-coffee-image', 'why-choose-us-about-img');

const whyChooseUsAboutCoffeeTextContainer = document.createElement('div');
whyChooseUsAboutCoffeeTextContainer.classList.add('why-choose-us-about-coffee-text-container');

const whyChooseUsAboutCoffeeTextH3 = document.createElement('h3');
whyChooseUsAboutCoffeeTextH3.textContent = 'Quality Coffee';
whyChooseUsAboutCoffeeTextH3.classList.add('why-choose-us-about-coffee-text-h3', 'why-choose-us-about-coffee-text'); 

const whyChooseUsAboutCoffeeSubtextHigher = document.createElement('p');
whyChooseUsAboutCoffeeSubtextHigher.textContent = 'We source the finest beans and';
whyChooseUsAboutCoffeeSubtextHigher.classList.add('why-choose-us-about-coffee-subtext-higher', 'why-choose-us-about-coffee-text');

const whyChooseUsAboutCoffeeSubtextLower = document.createElement('p');
whyChooseUsAboutCoffeeSubtextLower.textContent = 'brew every cup to perfection.'
whyChooseUsAboutCoffeeSubtextLower.classList.add('why-choose-us-about-coffee-subtext-lower', 'why-choose-us-about-coffee-text');

const whyChooseUsAboutCoffeeBtn = document.createElement('button');
whyChooseUsAboutCoffeeBtn.textContent = 'Learn More';
whyChooseUsAboutCoffeeBtn.classList.add('why-choose-us-about-coffee-btn');

whyChooseUsAboutCoffeeImageContainer.appendChild(whyChooseUsAboutCoffeeImage);

whyChooseUsAboutCoffeeTextContainer.append(whyChooseUsAboutCoffeeTextH3, whyChooseUsAboutCoffeeSubtextHigher, whyChooseUsAboutCoffeeSubtextLower, whyChooseUsAboutCoffeeBtn);

whyChooseUsAboutCoffeeQualityContainer.append(whyChooseUsAboutCoffeeImageContainer, whyChooseUsAboutCoffeeTextContainer);

const whyChooseUsAboutPastriesContainer = document.createElement('div');
whyChooseUsAboutPastriesContainer.classList.add('why-choose-us-about-pastries-container');

const whyChooseUsAboutPastriesImageContainer = document.createElement('div');
whyChooseUsAboutPastriesImageContainer.classList.add('why-choose-us-about-pastries-image-container');

const whyChooseUsAboutPastriesImage = document.createElement('img');
whyChooseUsAboutPastriesImage.src = images.cakeImage;
whyChooseUsAboutPastriesImage.alt = 'Cake Image';
whyChooseUsAboutPastriesImage.classList.add('why-choose-us-about-pastries-image', 'why-choose-us-about-img');

const whyChooseUsAboutPastriesTextContainer = document.createElement('div');
whyChooseUsAboutPastriesTextContainer.classList.add('why-choose-us-about-pastries-text-container');

const whyChooseUsAboutPastriesTextH3 = document.createElement('h3');
whyChooseUsAboutPastriesTextH3.textContent = 'Fresh & Delicious';
whyChooseUsAboutPastriesTextH3.classList.add('why-choose-us-about-pastries-text-h3', 'why-choose-us-about-pastries-text');

const whyChooseUsAboutPastriesSubtextHigher = document.createElement('p');
whyChooseUsAboutPastriesSubtextHigher.textContent = 'From pastries to meals, everything';
whyChooseUsAboutPastriesSubtextHigher.classList.add('why-choose-us-about-pastries-subtext-higher', 'why-choose-us-about-pastries-text');

const whyChooseUsAboutPastriesSubtextLower = document.createElement('p');
whyChooseUsAboutPastriesSubtextLower.textContent = 'is made fresh daily.';
whyChooseUsAboutPastriesSubtextLower.classList.add('why-choose-us-about-pastries-subtext-lower', 'why-choose-us-about-pastries-text');

const whyChooseUsAboutPastriesBtn = document.createElement('button');
whyChooseUsAboutPastriesBtn.textContent = 'Learn More';
whyChooseUsAboutPastriesBtn.classList.add('why-choose-us-about-pastries-btn');

whyChooseUsAboutPastriesImageContainer.appendChild(whyChooseUsAboutPastriesImage);

whyChooseUsAboutPastriesTextContainer.append(whyChooseUsAboutPastriesTextH3, whyChooseUsAboutPastriesSubtextHigher, whyChooseUsAboutPastriesSubtextLower, whyChooseUsAboutPastriesBtn);

whyChooseUsAboutPastriesContainer.append(whyChooseUsAboutPastriesImageContainer, whyChooseUsAboutPastriesTextContainer);

const whyChooseUsAboutAtmosphereContainer = document.createElement('div');
whyChooseUsAboutAtmosphereContainer.classList.add('why-choose-us-about-atmosphere-container');

const whyChooseUsAboutAtmosphereImageContainer = document.createElement('div');
whyChooseUsAboutAtmosphereImageContainer.classList.add('why-choose-us-about-atmosphere-image-container');

const whyChooseUsAboutAtmosphereImage = document.createElement('img');
whyChooseUsAboutAtmosphereImage.src = images.coffeeRestaurantImageInterier;
whyChooseUsAboutAtmosphereImage.alt = 'Coffee Restaurant Interier Image';
whyChooseUsAboutAtmosphereImage.classList.add('why-choose-us-about-atmosphere-image', 'why-choose-us-about-img');

const whyChooseUsAboutAtmosphereTextContainer = document.createElement('div');
whyChooseUsAboutAtmosphereTextContainer.classList.add('why-choose-us-about-atmosphere-text-container');

const whyChooseUsAboutAtmosphereTextH3 = document.createElement('h3');
whyChooseUsAboutAtmosphereTextH3.textContent = 'Cozy Atmosphere';
whyChooseUsAboutAtmosphereTextH3.classList.add('why-choose-us-about-atmosphere-text-h3', 'why-choose-us-about-atmosphere-text');

const whyChooseUsAboutAtmosphereSubtextHigher = document.createElement('p');
whyChooseUsAboutAtmosphereSubtextHigher.textContent = 'A warm and welcoming space';
whyChooseUsAboutAtmosphereSubtextHigher.classList.add('why-choose-us-about-atmosphere-subtext-higher', 'why-choose-us-about-atmosphere-text');

const whyChooseUsAboutAtmosphereSubtextLower = document.createElement('p');
whyChooseUsAboutAtmosphereSubtextLower.textContent = 'to relax, work, or catch up.';
whyChooseUsAboutAtmosphereSubtextLower.classList.add('why-choose-us-about-atmosphere-subtext-lower', 'why-choose-us-about-atmosphere-text');

const whyChooseUsAboutAtmosphereBtn = document.createElement('button');
whyChooseUsAboutAtmosphereBtn.textContent = 'Learn More';
whyChooseUsAboutAtmosphereBtn.classList.add('why-choose-us-about-atmosphere-btn');

whyChooseUsAboutAtmosphereImageContainer.appendChild(whyChooseUsAboutAtmosphereImage);

whyChooseUsAboutAtmosphereTextContainer.append(whyChooseUsAboutAtmosphereTextH3, whyChooseUsAboutAtmosphereSubtextHigher, whyChooseUsAboutAtmosphereSubtextLower, whyChooseUsAboutAtmosphereBtn);

whyChooseUsAboutAtmosphereContainer.append(whyChooseUsAboutAtmosphereImageContainer, whyChooseUsAboutAtmosphereTextContainer);

whyChooseUsAboutContainer.append(whyChooseUsAboutCoffeeQualityContainer, whyChooseUsAboutPastriesContainer, whyChooseUsAboutAtmosphereContainer);

whyChooseUsIntroContainer.append(whyChooseUsIntroSvg, whyChooseUsIntroHigerText, whyChooseUsIntroLowerText);

whyChooseUsContainer.append(whyChooseUsIntroContainer, whyChooseUsAboutContainer);

return whyChooseUsContainer;
};

function renderOurMenuHighlights() {
const ourMenuHighlightsContainer = document.createElement('div');
ourMenuHighlightsContainer.classList.add('our-menu-highlights-container');

const ourMenuHighlightsTextContainer = document.createElement('div');
ourMenuHighlightsTextContainer.classList.add('our-menu-highlights-text-container');

const ourMenuHighlightsSvg = document.createElement('img');
ourMenuHighlightsSvg.src = images.coffeeBeansIcon;
ourMenuHighlightsSvg.alt = 'Coffee Beans Icon';
ourMenuHighlightsSvg.classList.add('our-menu-highlights-svg');

const ourMenuHighlightsHigerText = document.createElement('h2');
ourMenuHighlightsHigerText.textContent = 'Our Menu Highlights';
ourMenuHighlightsHigerText.classList.add('our-menu-highlights-higer-text', 'our-menu-highlights-text');

const ourMenuHighlightsLowerText = document.createElement('p');
ourMenuHighlightsLowerText.textContent = 'Handcrafted with love, made for you.';
ourMenuHighlightsLowerText.classList.add('our-menu-highlights-lower-text', 'our-menu-highlights-text');

const ourMenuHighlightsItemsContainer = document.createElement('div');
ourMenuHighlightsItemsContainer.classList.add('our-menu-highlights-items-container');

const featuredMenuItems = menuItems.filter(item => item.featured);
featuredMenuItems.forEach(item => {
    const ourMenuHighlightsProductContainer = document.createElement('div');
    ourMenuHighlightsProductContainer.classList.add('our-menu-highlights-product-container', `our-menu-highlights-${item.class}-container`);

    const ourMenuHighlightsProductImageContainer = document.createElement('div');
    ourMenuHighlightsProductImageContainer.classList.add('our-menu-highlights-product-image-container', `our-menu-highlights-${item.class}-image-container`);
    
    const ourMenuHighlightsProductImage = document.createElement('img');
    ourMenuHighlightsProductImage.src = item.image;
    ourMenuHighlightsProductImage.alt = item.name + " Image";
    ourMenuHighlightsProductImage.classList.add('our-menu-highlights-product-image', `our-menu-highlights-${item.class}-image`);

    const ourMenuHighlightsProductTextContainer = document.createElement('div');
    ourMenuHighlightsProductTextContainer.classList.add('our-menu-highlights-product-text-container', `our-menu-highlights-${item.class}-text-container`);
    
    const ourMenuHighlightsProductTextH3 = document.createElement('h3');
    ourMenuHighlightsProductTextH3.textContent = item.name;
    ourMenuHighlightsProductTextH3.classList.add('our-menu-highlights-product-text-h3', `our-menu-highlights-${item.class}-text-h3`);

    const ourMenuHighlightsProductPrice = document.createElement('p');
    ourMenuHighlightsProductPrice.textContent = item.price;
    ourMenuHighlightsProductPrice.classList.add('our-menu-highlights-product-price', `our-menu-highlights-${item.class}-price`);

    ourMenuHighlightsProductImageContainer.appendChild(ourMenuHighlightsProductImage);

    ourMenuHighlightsProductTextContainer.append(ourMenuHighlightsProductTextH3, ourMenuHighlightsProductPrice);

    ourMenuHighlightsProductContainer.append(ourMenuHighlightsProductImageContainer, ourMenuHighlightsProductTextContainer);

    ourMenuHighlightsItemsContainer.appendChild(ourMenuHighlightsProductContainer);
});
    ourMenuHighlightsTextContainer.append(ourMenuHighlightsSvg, ourMenuHighlightsHigerText, ourMenuHighlightsLowerText);

    ourMenuHighlightsContainer.append(ourMenuHighlightsTextContainer, ourMenuHighlightsItemsContainer);
    return ourMenuHighlightsContainer;
}

function renderHomePage(content) {
    content.innerHTML = '';
    content.append(renderLandingImage(),
                renderWhyChooseUs(), 
                renderOurMenuHighlights(),
            );
        };

export default renderHomePage;