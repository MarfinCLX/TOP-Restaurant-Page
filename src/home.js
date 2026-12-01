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

    const viewFullMenuBtn = document.createElement('button');
    viewFullMenuBtn.textContent = 'View Full Menu';
    viewFullMenuBtn.classList.add('view-full-menu-btn');

    ourMenuHighlightsContainer.append(ourMenuHighlightsTextContainer, ourMenuHighlightsItemsContainer, viewFullMenuBtn);
    return ourMenuHighlightsContainer;
    return viewFullMenuBtn;
}

function renderVisitUs() {
    const visitUsContainer = document.createElement('div');
    visitUsContainer.classList.add('visit-us-container');

    const visitUsTextContainer = document.createElement('div');
    visitUsTextContainer.classList.add('visit-us-text-container');

    const visitUsTodayText = document.createElement('h2');
    visitUsTodayText.textContent = 'Visit Us Today';
    visitUsTodayText.classList.add('visit-us-today-text', 'visit-us-text');

    const visitUsHigherText = document.createElement('p');
    visitUsHigherText.textContent = `We'd love to welcome you to our café!`;
    visitUsHigherText.classList.add('visit-us-higher-text', 'visit-us-text');

    const visitUsMediumText = document.createElement('p');
    visitUsMediumText.textContent = 'Come for the coffee, stay for the';
    visitUsMediumText.classList.add('visit-us-medium-text', 'visit-us-text');

    const visitUsLowerText = document.createElement('p');
    visitUsLowerText.textContent = 'good vibes!';
    visitUsLowerText.classList.add('visit-us-lower-text', 'visit-us-text');

    const findOurLocationBtn = document.createElement('button');
    findOurLocationBtn.textContent = 'Find Our Location';
    findOurLocationBtn.classList.add('find-our-location-btn');

    const visitUsImagesContainer = document.createElement('div');

    const visitUsImageCafeExteriorContainer = document.createElement('div');
    visitUsImageCafeExteriorContainer.classList.add('visit-us-image-cafe-exterior-container', 'visit-us-image-container');

    const visitUsImageCafeExterior = document.createElement('img');
    visitUsImageCafeExterior.src = images.cofeRestaurantExteriorImage;
    visitUsImageCafeExterior.alt = 'Coffee Restaurant Exterior Image';
    visitUsImageCafeExterior.classList.add('visit-us-image-cafe-exterior', 'visit-us-image');

    const visitUsImageMakingCappuccinoContainer = document.createElement('div');
    visitUsImageMakingCappuccinoContainer.classList.add('visit-us-image-making-cappuccino-container', 'visit-us-image-container');

    const visitUsImageMakingCappuccino = document.createElement('img');
    visitUsImageMakingCappuccino.src = images.makingCappuccinoImage;
    visitUsImageMakingCappuccino.alt = 'Making Cappuccino Image';
    visitUsImageMakingCappuccino.classList.add('visit-us-image-making-cappuccino', 'visit-us-image');

    const visitUsImageCafeInteriorContainer = document.createElement('div');
    visitUsImageCafeInteriorContainer.classList.add('visit-us-image-cafe-interior-container', 'visit-us-image-container');

    const visitUsImageCafeInterior = document.createElement('img');
    visitUsImageCafeInterior.src = images.cofeRestaurantInteriorImage;
    visitUsImageCafeInterior.alt = 'Coffee Restaurant Interior Image';
    visitUsImageCafeInterior.classList.add('visit-us-image-cafe-interior', 'visit-us-image');
    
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
    newsletterContainer.classList.add('newsletter-container');

    const newsletterTextContainer = document.createElement('div');
    newsletterTextContainer.classList.add('newsletter-text-container');

    const newsletterSvgContainer = document.createElement('div');
    newsletterSvgContainer.classList.add('newsletter-svg-container');

    const newsletterSvg = document.createElement('img');
    newsletterSvg.src = images.coffeeBeansIcon;
    newsletterSvg.alt = 'Coffee Beans Icon';
    newsletterSvg.classList.add('newsletter-svg');

    const newsletterHigerText = document.createElement('h2');
    newsletterHigerText.textContent = 'Stay in the Loop!';
    newsletterHigerText.classList.add('newsletter-higer-text', 'newsletter-text');

    const newsletterLowerText = document.createElement('p');
    newsletterLowerText.textContent = 'Subscribe to get updates on new  menu items, special offers, and events.';
    newsletterLowerText.classList.add('newsletter-lower-text', 'newsletter-text');

    const newsletterInputContainer = document.createElement('div');
    newsletterInputContainer.classList.add('newsletter-input-container');

    const newsletterInput = document.createElement('input');
    newsletterInput.type = 'email';
    newsletterInput.placeholder = 'Enter your email address';
    newsletterInput.classList.add('newsletter-input');

    const newsletterSubmitBtn = document.createElement('button');
    newsletterSubmitBtn.textContent = 'Subscribe';
    newsletterSubmitBtn.classList.add('newsletter-submit-btn');

    const followUsContainer = document.createElement('div');
    followUsContainer.classList.add('follow-us-container');

    const followUsText = document.createElement('p');
    followUsText.textContent = 'Follow us';
    followUsText.classList.add('follow-us-text');

    const socialMediaIconsContainer = document.createElement('div');
    socialMediaIconsContainer.classList.add('social-media-icons-container');

    const instagramIcon = document.createElement('img');
    instagramIcon.src = images.instagramIcon;
    instagramIcon.alt = 'Instagram Icon';
    instagramIcon.classList.add('instagram-icon', 'social-media-icons');

    const facebookIcon = document.createElement('img');
    facebookIcon.src = images.facebookIcon;
    facebookIcon.alt = 'Facebook Icon';
    facebookIcon.classList.add('facebook-icon', 'social-media-icons');

    const twitterIcon = document.createElement('img');
    twitterIcon.src = images.twitterIcon;
    twitterIcon.alt = 'Twitter Icon';
    twitterIcon.classList.add('twitter-icon', 'social-media-icons');

    const pinterestIcon = document.createElement('img');
    pinterestIcon.src = images.pinterestIcon;
    pinterestIcon.alt = 'Pinterest Icon';
    pinterestIcon.classList.add('pinterest-icon', 'social-media-icons');

    newsletterInputContainer.append(newsletterInput, newsletterSubmitBtn);

    socialMediaIconsContainer.append(instagramIcon, facebookIcon, twitterIcon, pinterestIcon);

    followUsContainer.append(followUsText, socialMediaIconsContainer);

    newsletterContainer.append(newsletterInputContainer, followUsContainer);

    newsletterSvgContainer.appendChild(newsletterSvg);

    newsletterTextContainer.append(newsletterHigerText, newsletterLowerText);

    newsletterContainer.append(newsletterSvgContainer, newsletterTextContainer, newsletterInputContainer, followUsContainer);

    return newsletterContainer;
}

function renderHomePage() {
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