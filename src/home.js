import images from './images.js';
import { menuItems } from './menu.js'

function renderLandingImage() {
const landingImageContainer = document.createElement('div');
landingImageContainer.classList.add('home-landing-image-container');

const landingTextContainer = document.createElement('div');
landingTextContainer.classList.add('home-landing-text-container');

const welcomeText = document.createElement('p');
welcomeText.textContent = 'Welcome to Our Café';
welcomeText.classList.add('home-welcome-text-p');

const quoteUpperText = document.createElement('p');
quoteUpperText.textContent = 'Good Coffee,';
quoteUpperText.classList.add('home-quote-upper-text-p', 'home-quote-text-p');

const quoteLowerText = document.createElement('p');
quoteLowerText.textContent = 'Great Moments';
quoteLowerText.classList.add('home-quote-lower-text-p', 'home-quote-text-p');

const recomendationUpperText = document.createElement('p');
recomendationUpperText.textContent = 'Savor handcrafted coffee, fresh pastries, and cozy vibes.';
recomendationUpperText.classList.add('home-recomendation-upper-text-p', 'home-recomendation-text-p');

const recomendationLowerText = document.createElement('p');
recomendationLowerText.textContent = 'Your perfect daily escape.';
recomendationLowerText.classList.add('home-recomendation-lower-text-p', 'home-recomendation-text-p');

const viewMenuBtn = document.createElement('button');
viewMenuBtn.textContent = 'View Our Menu';
viewMenuBtn.classList.add('home-view-menu-btn');

landingTextContainer.append(welcomeText, quoteUpperText, quoteLowerText, recomendationUpperText, recomendationLowerText, viewMenuBtn);
landingImageContainer.appendChild(landingTextContainer); 

return landingImageContainer;
}

function renderWhyChooseUs() {
const whyChooseUsContainer = document.createElement('div');
whyChooseUsContainer.classList.add('home-why-choose-us-container');

const whyChooseUsIntroContainer = document.createElement('div');
whyChooseUsIntroContainer.classList.add('home-why-choose-us-intro-container');

const whyChooseUsIntroSvg = document.createElement('img');
whyChooseUsIntroSvg.src = images.coffeeBeansIcon;
whyChooseUsIntroSvg.alt = 'Coffee Beans Icon';
whyChooseUsIntroSvg.classList.add('home-why-choose-us-intro-svg');

const whyChooseUsIntroHigerText = document.createElement('h2');
whyChooseUsIntroHigerText.textContent = 'Why Choose Us?';
whyChooseUsIntroHigerText.classList.add('home-why-choose-us-intro-higer-text', 'home-why-choose-us-intro-text');

const whyChooseUsIntroLowerText = document.createElement('p');
whyChooseUsIntroLowerText.textContent = 'We are passionate about quality, comfort, and creating memorable moments for every guest.';
whyChooseUsIntroLowerText.classList.add('home-why-choose-us-intro-lower-text', 'home-why-choose-us-intro-text');

const whyChooseUsAboutContainer = document.createElement('div');
whyChooseUsAboutContainer.classList.add('home-why-choose-us-about-container');

const whyChooseUsAboutCoffeeQualityContainer = document.createElement('div');
whyChooseUsAboutCoffeeQualityContainer.classList.add('home-why-choose-us-about-coffee-quality-container');

const whyChooseUsAboutCoffeeImageContainer = document.createElement('div');
whyChooseUsAboutCoffeeImageContainer.classList.add('home-why-choose-us-about-coffee-image-container');

const whyChooseUsAboutCoffeeImage = document.createElement('img');
whyChooseUsAboutCoffeeImage.src = images.coffeeCupImage;
whyChooseUsAboutCoffeeImage.alt = 'Coffee Cup Image';
whyChooseUsAboutCoffeeImage.classList.add('home-why-choose-us-about-coffee-image', 'home-why-choose-us-about-img');

const whyChooseUsAboutCoffeeTextContainer = document.createElement('div');
whyChooseUsAboutCoffeeTextContainer.classList.add('home-why-choose-us-about-coffee-text-container');

const whyChooseUsAboutCoffeeTextH3 = document.createElement('h3');
whyChooseUsAboutCoffeeTextH3.textContent = 'Quality Coffee';
whyChooseUsAboutCoffeeTextH3.classList.add('home-why-choose-us-about-coffee-text-h3', 'home-why-choose-us-about-coffee-text'); 

const whyChooseUsAboutCoffeeSubtextHigher = document.createElement('p');
whyChooseUsAboutCoffeeSubtextHigher.textContent = 'We source the finest beans and';
whyChooseUsAboutCoffeeSubtextHigher.classList.add('home-why-choose-us-about-coffee-subtext-higher', 'home-why-choose-us-about-coffee-text');

const whyChooseUsAboutCoffeeSubtextLower = document.createElement('p');
whyChooseUsAboutCoffeeSubtextLower.textContent = 'brew every cup to perfection.'
whyChooseUsAboutCoffeeSubtextLower.classList.add('home-why-choose-us-about-coffee-subtext-lower', 'home-why-choose-us-about-coffee-text');

const whyChooseUsAboutCoffeeBtn = document.createElement('button');
whyChooseUsAboutCoffeeBtn.textContent = 'Learn More';
whyChooseUsAboutCoffeeBtn.classList.add('home-why-choose-us-about-coffee-btn');

whyChooseUsAboutCoffeeImageContainer.appendChild(whyChooseUsAboutCoffeeImage);

whyChooseUsAboutCoffeeTextContainer.append(whyChooseUsAboutCoffeeTextH3, whyChooseUsAboutCoffeeSubtextHigher, whyChooseUsAboutCoffeeSubtextLower, whyChooseUsAboutCoffeeBtn);

whyChooseUsAboutCoffeeQualityContainer.append(whyChooseUsAboutCoffeeImageContainer, whyChooseUsAboutCoffeeTextContainer);

const whyChooseUsAboutPastriesContainer = document.createElement('div');
whyChooseUsAboutPastriesContainer.classList.add('home-why-choose-us-about-pastries-container');

const whyChooseUsAboutPastriesImageContainer = document.createElement('div');
whyChooseUsAboutPastriesImageContainer.classList.add('home-why-choose-us-about-pastries-image-container');

const whyChooseUsAboutPastriesImage = document.createElement('img');
whyChooseUsAboutPastriesImage.src = images.cakeImage;
whyChooseUsAboutPastriesImage.alt = 'Cake Image';
whyChooseUsAboutPastriesImage.classList.add('home-why-choose-us-about-pastries-image', 'home-why-choose-us-about-img');

const whyChooseUsAboutPastriesTextContainer = document.createElement('div');
whyChooseUsAboutPastriesTextContainer.classList.add('home-why-choose-us-about-pastries-text-container');

const whyChooseUsAboutPastriesTextH3 = document.createElement('h3');
whyChooseUsAboutPastriesTextH3.textContent = 'Fresh & Delicious';
whyChooseUsAboutPastriesTextH3.classList.add('home-why-choose-us-about-pastries-text-h3', 'home-why-choose-us-about-pastries-text');

const whyChooseUsAboutPastriesSubtextHigher = document.createElement('p');
whyChooseUsAboutPastriesSubtextHigher.textContent = 'From pastries to meals, everything';
whyChooseUsAboutPastriesSubtextHigher.classList.add('home-why-choose-us-about-pastries-subtext-higher', 'home-why-choose-us-about-pastries-text');

const whyChooseUsAboutPastriesSubtextLower = document.createElement('p');
whyChooseUsAboutPastriesSubtextLower.textContent = 'is made fresh daily.';
whyChooseUsAboutPastriesSubtextLower.classList.add('home-why-choose-us-about-pastries-subtext-lower', 'home-why-choose-us-about-pastries-text');

const whyChooseUsAboutPastriesBtn = document.createElement('button');
whyChooseUsAboutPastriesBtn.textContent = 'Learn More';
whyChooseUsAboutPastriesBtn.classList.add('home-why-choose-us-about-pastries-btn');

whyChooseUsAboutPastriesImageContainer.appendChild(whyChooseUsAboutPastriesImage);

whyChooseUsAboutPastriesTextContainer.append(whyChooseUsAboutPastriesTextH3, whyChooseUsAboutPastriesSubtextHigher, whyChooseUsAboutPastriesSubtextLower, whyChooseUsAboutPastriesBtn);

whyChooseUsAboutPastriesContainer.append(whyChooseUsAboutPastriesImageContainer, whyChooseUsAboutPastriesTextContainer);

const whyChooseUsAboutAtmosphereContainer = document.createElement('div');
whyChooseUsAboutAtmosphereContainer.classList.add('home-why-choose-us-about-atmosphere-container');

const whyChooseUsAboutAtmosphereImageContainer = document.createElement('div');
whyChooseUsAboutAtmosphereImageContainer.classList.add('home-why-choose-us-about-atmosphere-image-container');

const whyChooseUsAboutAtmosphereImage = document.createElement('img');
whyChooseUsAboutAtmosphereImage.src = images.coffeeRestaurantImageInterier;
whyChooseUsAboutAtmosphereImage.alt = 'Coffee Restaurant Interier Image';
whyChooseUsAboutAtmosphereImage.classList.add('home-why-choose-us-about-atmosphere-image', 'home-why-choose-us-about-img');

const whyChooseUsAboutAtmosphereTextContainer = document.createElement('div');
whyChooseUsAboutAtmosphereTextContainer.classList.add('home-why-choose-us-about-atmosphere-text-container');

const whyChooseUsAboutAtmosphereTextH3 = document.createElement('h3');
whyChooseUsAboutAtmosphereTextH3.textContent = 'Cozy Atmosphere';
whyChooseUsAboutAtmosphereTextH3.classList.add('home-why-choose-us-about-atmosphere-text-h3', 'home-why-choose-us-about-atmosphere-text');

const whyChooseUsAboutAtmosphereSubtextHigher = document.createElement('p');
whyChooseUsAboutAtmosphereSubtextHigher.textContent = 'A warm and welcoming space';
whyChooseUsAboutAtmosphereSubtextHigher.classList.add('home-why-choose-us-about-atmosphere-subtext-higher', 'home-why-choose-us-about-atmosphere-text');

const whyChooseUsAboutAtmosphereSubtextLower = document.createElement('p');
whyChooseUsAboutAtmosphereSubtextLower.textContent = 'to relax, work, or catch up.';
whyChooseUsAboutAtmosphereSubtextLower.classList.add('home-why-choose-us-about-atmosphere-subtext-lower', 'home-why-choose-us-about-atmosphere-text');

const whyChooseUsAboutAtmosphereBtn = document.createElement('button');
whyChooseUsAboutAtmosphereBtn.textContent = 'Learn More';
whyChooseUsAboutAtmosphereBtn.classList.add('home-why-choose-us-about-atmosphere-btn');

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
ourMenuHighlightsContainer.classList.add('home-our-menu-highlights-container');

const ourMenuHighlightsTextContainer = document.createElement('div');
ourMenuHighlightsTextContainer.classList.add('home-our-menu-highlights-text-container');

const ourMenuHighlightsSvg = document.createElement('img');
ourMenuHighlightsSvg.src = images.coffeeBeansIcon;
ourMenuHighlightsSvg.alt = 'Coffee Beans Icon';
ourMenuHighlightsSvg.classList.add('home-our-menu-highlights-svg');

const ourMenuHighlightsHigerText = document.createElement('h2');
ourMenuHighlightsHigerText.textContent = 'Our Menu Highlights';
ourMenuHighlightsHigerText.classList.add('home-our-menu-highlights-higer-text', 'home-our-menu-highlights-text');

const ourMenuHighlightsLowerText = document.createElement('p');
ourMenuHighlightsLowerText.textContent = 'Handcrafted with love, made for you.';
ourMenuHighlightsLowerText.classList.add('home-our-menu-highlights-lower-text', 'home-our-menu-highlights-text');

const ourMenuHighlightsItemsContainer = document.createElement('div');
ourMenuHighlightsItemsContainer.classList.add('home-our-menu-highlights-items-container');

const featuredMenuItems = menuItems.filter(item => item.featured);
featuredMenuItems.forEach(item => {
    const ourMenuHighlightsProductContainer = document.createElement('div');
    ourMenuHighlightsProductContainer.classList.add('home-our-menu-highlights-product-container', `home-our-menu-highlights-${item.class}-container`);

    const ourMenuHighlightsProductImageContainer = document.createElement('div');
    ourMenuHighlightsProductImageContainer.classList.add('home-our-menu-highlights-product-image-container', `home-our-menu-highlights-${item.class}-image-container`);
    
    const ourMenuHighlightsProductImage = document.createElement('img');
    ourMenuHighlightsProductImage.src = item.image;
    ourMenuHighlightsProductImage.alt = item.name + " Image";
    ourMenuHighlightsProductImage.classList.add('home-our-menu-highlights-product-image', `home-our-menu-highlights-${item.class}-image`);

    const ourMenuHighlightsProductTextContainer = document.createElement('div');
    ourMenuHighlightsProductTextContainer.classList.add('home-our-menu-highlights-product-text-container', `home-our-menu-highlights-${item.class}-text-container`);
    
    const ourMenuHighlightsProductTextH3 = document.createElement('h3');
    ourMenuHighlightsProductTextH3.textContent = item.name;
    ourMenuHighlightsProductTextH3.classList.add('home-our-menu-highlights-product-text-h3', `home-our-menu-highlights-${item.class}-text-h3`);

    const ourMenuHighlightsProductPrice = document.createElement('p');
    ourMenuHighlightsProductPrice.textContent = item.price;
    ourMenuHighlightsProductPrice.classList.add('home-our-menu-highlights-product-price', `home-our-menu-highlights-${item.class}-price`);

    ourMenuHighlightsProductImageContainer.appendChild(ourMenuHighlightsProductImage);

    ourMenuHighlightsProductTextContainer.append(ourMenuHighlightsProductTextH3, ourMenuHighlightsProductPrice);

    ourMenuHighlightsProductContainer.append(ourMenuHighlightsProductImageContainer, ourMenuHighlightsProductTextContainer);

    ourMenuHighlightsItemsContainer.appendChild(ourMenuHighlightsProductContainer);
});
    ourMenuHighlightsTextContainer.append(ourMenuHighlightsSvg, ourMenuHighlightsHigerText, ourMenuHighlightsLowerText);

    const viewFullMenuBtn = document.createElement('button');
    viewFullMenuBtn.textContent = 'View Full Menu';
    viewFullMenuBtn.classList.add('home-view-full-menu-btn');

    ourMenuHighlightsContainer.append(ourMenuHighlightsTextContainer, ourMenuHighlightsItemsContainer, viewFullMenuBtn);
    return ourMenuHighlightsContainer;
    return viewFullMenuBtn;
}

function renderVisitUs() {
    const visitUsContainer = document.createElement('div');
    visitUsContainer.classList.add('home-visit-us-container');

    const visitUsTextContainer = document.createElement('div');
    visitUsTextContainer.classList.add('home-visit-us-text-container');

    const visitUsTodayText = document.createElement('h2');
    visitUsTodayText.textContent = 'Visit Us Today';
    visitUsTodayText.classList.add('home-visit-us-today-text', 'home-visit-us-text');

    const visitUsHigherText = document.createElement('p');
    visitUsHigherText.textContent = `We'd love to welcome you to our café!`;
    visitUsHigherText.classList.add('home-visit-us-higher-text', 'home-visit-us-text');

    const visitUsMediumText = document.createElement('p');
    visitUsMediumText.textContent = 'Come for the coffee, stay for the';
    visitUsMediumText.classList.add('home-visit-us-medium-text', 'home-visit-us-text');

    const visitUsLowerText = document.createElement('p');
    visitUsLowerText.textContent = 'good vibes!';
    visitUsLowerText.classList.add('home-visit-us-lower-text', 'home-visit-us-text');

    const findOurLocationBtn = document.createElement('button');
    findOurLocationBtn.textContent = 'Find Our Location';
    findOurLocationBtn.classList.add('home-find-our-location-btn');

    const visitUsImagesContainer = document.createElement('div');

    const visitUsImageCafeExteriorContainer = document.createElement('div');
    visitUsImageCafeExteriorContainer.classList.add('home-visit-us-image-cafe-exterior-container', 'home-visit-us-image-container');

    const visitUsImageCafeExterior = document.createElement('img');
    visitUsImageCafeExterior.src = images.cofeRestaurantExteriorImage;
    visitUsImageCafeExterior.alt = 'Coffee Restaurant Exterior Image';
    visitUsImageCafeExterior.classList.add('home-visit-us-image-cafe-exterior', 'home-visit-us-image');

    const visitUsImageMakingCappuccinoContainer = document.createElement('div');
    visitUsImageMakingCappuccinoContainer.classList.add('home-visit-us-image-making-cappuccino-container', 'home-visit-us-image-container');

    const visitUsImageMakingCappuccino = document.createElement('img');
    visitUsImageMakingCappuccino.src = images.makingCappuccinoImage;
    visitUsImageMakingCappuccino.alt = 'Making Cappuccino Image';
    visitUsImageMakingCappuccino.classList.add('home-visit-us-image-making-cappuccino', 'home-visit-us-image');

    const visitUsImageCafeInteriorContainer = document.createElement('div');
    visitUsImageCafeInteriorContainer.classList.add('home-visit-us-image-cafe-interior-container', 'home-visit-us-image-container');

    const visitUsImageCafeInterior = document.createElement('img');
    visitUsImageCafeInterior.src = images.cofeRestaurantInteriorImage;
    visitUsImageCafeInterior.alt = 'Coffee Restaurant Interior Image';
    visitUsImageCafeInterior.classList.add('home-visit-us-image-cafe-interior', 'home-visit-us-image');
    
    visitUsImageCafeExteriorContainer.appendChild(visitUsImageCafeExterior);

    visitUsImageMakingCappuccinoContainer.appendChild(visitUsImageMakingCappuccino);

    visitUsImageCafeInteriorContainer.appendChild(visitUsImageCafeInterior);

    visitUsImagesContainer.append(visitUsImageCafeExteriorContainer, visitUsImageMakingCappuccinoContainer, visitUsImageCafeInteriorContainer);

    visitUsTextContainer.append(visitUsTodayText, visitUsHigherText, visitUsMediumText, visitUsLowerText, findOurLocationBtn);

   visitUsContainer.append(visitUsTextContainer, visitUsImagesContainer);

    return visitUsContainer;
    return findOurLocationBtn;
}

function renderNewsletter() {
    const newsletterContainer = document.createElement('div');
    newsletterContainer.classList.add('home-newsletter-container');

    const newsletterTextContainer = document.createElement('div');
    newsletterTextContainer.classList.add('home-newsletter-text-container');

    const newsletterSvgContainer = document.createElement('div');
    newsletterSvgContainer.classList.add('home-newsletter-svg-container');

    const newsletterSvg = document.createElement('img');
    newsletterSvg.src = images.coffeeBeansIcon;
    newsletterSvg.alt = 'Coffee Beans Icon';
    newsletterSvg.classList.add('home-newsletter-svg');

    const newsletterHigerText = document.createElement('h2');
    newsletterHigerText.textContent = 'Stay in the Loop!';
    newsletterHigerText.classList.add('home-newsletter-higer-text', 'home-newsletter-text');

    const newsletterLowerText = document.createElement('p');
    newsletterLowerText.textContent = 'Subscribe to get updates on new  menu items, special offers, and events.';
    newsletterLowerText.classList.add('home-newsletter-lower-text', 'home-newsletter-text');

    const newsletterInputContainer = document.createElement('div');
    newsletterInputContainer.classList.add('home-newsletter-input-container');

    const newsletterInput = document.createElement('input');
    newsletterInput.type = 'email';
    newsletterInput.placeholder = 'Enter your email address';
    newsletterInput.classList.add('home-newsletter-input');

    const newsletterSubmitBtn = document.createElement('button');
    newsletterSubmitBtn.textContent = 'Subscribe';
    newsletterSubmitBtn.classList.add('home-newsletter-submit-btn');

    const followUsContainer = document.createElement('div');
    followUsContainer.classList.add('home-follow-us-container');

    const followUsText = document.createElement('p');
    followUsText.textContent = 'Follow us';
    followUsText.classList.add('home-follow-us-text');

    const socialMediaIconsContainer = document.createElement('div');
    socialMediaIconsContainer.classList.add('home-social-media-icons-container');

    const instagramIcon = document.createElement('img');
    instagramIcon.src = images.instagramIcon;
    instagramIcon.alt = 'Instagram Icon';
    instagramIcon.classList.add('home-instagram-icon', 'home-social-media-icons');

    const facebookIcon = document.createElement('img');
    facebookIcon.src = images.facebookIcon;
    facebookIcon.alt = 'Facebook Icon';
    facebookIcon.classList.add('home-facebook-icon', 'home-social-media-icons');

    const twitterIcon = document.createElement('img');
    twitterIcon.src = images.twitterIcon;
    twitterIcon.alt = 'Twitter Icon';
    twitterIcon.classList.add('home-twitter-icon', 'home-social-media-icons');

    const pinterestIcon = document.createElement('img');
    pinterestIcon.src = images.pinterestIcon;
    pinterestIcon.alt = 'Pinterest Icon';
    pinterestIcon.classList.add('home-pinterest-icon', 'home-social-media-icons');

    newsletterInputContainer.append(newsletterInput, newsletterSubmitBtn);

    socialMediaIconsContainer.append(instagramIcon, facebookIcon, twitterIcon, pinterestIcon);

    followUsContainer.append(followUsText, socialMediaIconsContainer);

    newsletterContainer.append(newsletterInputContainer, followUsContainer);

    newsletterSvgContainer.appendChild(newsletterSvg);

    newsletterTextContainer.append(newsletterHigerText, newsletterLowerText);

    newsletterContainer.append(newsletterSvgContainer, newsletterTextContainer, newsletterInputContainer, followUsContainer);

    return newsletterContainer;
}

function renderHomePage(content) {
    content.innerHTML = '';
    content.append(
                renderLandingImage(),
                renderWhyChooseUs(), 
                renderOurMenuHighlights(),
                renderVisitUs(),
                renderNewsletter()
            );
        };

export default renderHomePage;