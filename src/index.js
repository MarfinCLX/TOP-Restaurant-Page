import './style.css';
import images from './images.js';
import renderHomePage from './home.js';
import { renderAboutOurCafePage, renderAboutOurStoryFirstPartPage, renderAboutOurStorySecondPage, renderBePartOfOurStoryPage } from './about.js'
import { filterItems, renderMenuPage } from './menu-page.js';
import { renderOrderOnlineFirstPage, renderOrderOnlineSecondPage, renderCompleteYourOrderPage, cart } from './order-now.js';
import { renderContactPage } from './contact.js';
console.log('Webpack is working!');

const socialMediaNav = document.querySelector('.social-media-navigations-container');

const businessHours = document.querySelector('.business-hours-container');
const whatsappIcon = document.createElement('img');
whatsappIcon.src = images.whatsappIcon;
whatsappIcon.alt = 'Business Hours Icon';
whatsappIcon.classList.add('business-hours-icon', 'social-media-icons');

const businessHoursText = document.createElement('p');
businessHoursText.textContent = 'Mon-Sun: 7:00 AM - 9:00 PM';
businessHoursText.classList.add('business-hours-text');

businessHours.append(whatsappIcon, businessHoursText);

const socialMediaIcons = document.querySelector('.social-media-icons-container');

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

socialMediaIcons.append(instagramIcon, facebookIcon, twitterIcon, pinterestIcon);

const footerNewsletterSvgContainer = document.querySelector('.footer-newsletter-svg-container');

const footerNewsletterSvg = document.createElement('img');
footerNewsletterSvg.src = images.coffeeBeansIcon;
footerNewsletterSvg.alt = 'Coffee Beans Icon';
footerNewsletterSvg.classList.add('footer-newsletter-svg');

footerNewsletterSvgContainer.appendChild(footerNewsletterSvg);

const followUsSocialMediaContainer = document.querySelector('.follow-us-social-media-container');

const followUsInstagramIcon = document.createElement('img');
followUsInstagramIcon.src = images.instagramIcon;
followUsInstagramIcon.alt = 'Instagram Icon';
followUsInstagramIcon.classList.add('follow-us-instagram-icon', 'follow-us-icon');

const followUsFacebookIcon = document.createElement('img');
followUsFacebookIcon.src = images.facebookIcon;
followUsFacebookIcon.alt = 'Facebook Icon';
followUsFacebookIcon.classList.add('follow-us-facebook-icon', 'follow-us-icon');

const followUsTwitterIcon = document.createElement('img');
followUsTwitterIcon.src = images.twitterIcon;
followUsTwitterIcon.alt = 'Twitter Icon';
followUsTwitterIcon.classList.add('follow-us-twitter-icon', 'follow-us-icon');

const followUsPinterestIcon = document.createElement('img');
followUsPinterestIcon.src = images.pinterestIcon;
followUsPinterestIcon.alt = 'Pinterest Icon';
followUsPinterestIcon.classList.add('follow-us-pinterest-icon', 'follow-us-icon');

followUsSocialMediaContainer.append(followUsInstagramIcon, followUsFacebookIcon, followUsTwitterIcon, followUsPinterestIcon);

const content = document.getElementById('content');

function transitionTo(renderPage) {
    if (!document.startViewTransition || document.visibilityState !== 'visible') {
        renderPage();
        return;
    }
    document.startViewTransition(() => {
        renderPage();
    });
}

    renderHomePage(content);

const homeNavBtn = document.querySelector('.home-navigation-btn');
homeNavBtn.addEventListener('click', () => transitionTo(() => renderHomePage(content)));

const aboutNavBtn = document.querySelector('.about-navigation-btn');
aboutNavBtn.addEventListener('click', () => transitionTo(() => renderAboutOurCafePage(content)));

const menuNavBtn = document.querySelector('.menu-navigation-btn');
menuNavBtn.addEventListener('click', () => transitionTo(() => renderMenuPage(content)));

const orderOnlineBtn = document.querySelector('.order-online-btn');
orderOnlineBtn.addEventListener('click', () => transitionTo(() => renderOrderOnlineFirstPage(content)));

const contactNavBtn = document.querySelector('.contact-navigation-btn');
contactNavBtn.addEventListener('click', () => transitionTo(() => renderContactPage(content)));

content.addEventListener('click', (event) => {
    if (event.target.matches('.about-our-cafe-btn')) {
        transitionTo(() => renderAboutOurStoryFirstPartPage(content));
    } else if (event.target.matches('.more-of-our-story-f_p-btn') ) {
        transitionTo(() => renderAboutOurStorySecondPage(content));
    } else if (event.target.matches('.be-part-of-our-story-s_p-btn') ) {
        transitionTo(() => renderBePartOfOurStoryPage(content));
    } else if (event.target.matches('.your-story-starts-here-medium-text-btn')) {
        transitionTo(() => renderContactPage(content)) 
    } else if (event.target.matches('.home-view-menu-btn')) {
        transitionTo(() => renderMenuPage(content)) 
    } else if (event.target.matches('.home-view-full-menu-btn')) {
        transitionTo(() => renderMenuPage(content)) 
    } else if (event.target.matches('.menu-page-order-online-btn')) {
        transitionTo(() => renderOrderOnlineFirstPage(content));
    } else if (event.target.matches('.menu-page-order-now-btn')) {
        transitionTo(() => renderOrderOnlineFirstPage(content));
    } else if (event.target.matches('.order-now-f_p-btn')) {
        transitionTo(() => renderOrderOnlineSecondPage(content));
    } else if (event.target.matches('.order-online-s_p-processed-to-checkout-btn') && cart.length === 0) return
      else if (event.target.matches('.order-online-s_p-processed-to-checkout-btn')) {
        transitionTo(() => renderCompleteYourOrderPage(content));
    } else if (event.target.matches('.back-to-home-page-btn')) {
        transitionTo(() => renderHomePage(content));
    }
});

const newsLetterMessage = document.querySelector('.newsletter-message');
newsLetterMessage.classList.add('hidden');
const subscribeBtn = document.querySelector('.subscribe-btn');
const newsletterInput = document.querySelector('.newsletter-input');

subscribeBtn.addEventListener('click', () => {
    if (newsletterInput.value.trim() === '') {
        newsLetterMessage.textContent = 'Please enter your email address.';
        newsLetterMessage.classList.remove('hidden');
        newsLetterMessage.classList.remove('success-message');
        newsLetterMessage.classList.add('error-message');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterInput.value.trim())) {
        newsLetterMessage.textContent = 'Please enter a valid email address.';
        newsLetterMessage.classList.remove('hidden');
        newsLetterMessage.classList.remove('success-message');
        newsLetterMessage.classList.add('error-message');
    } else {
        newsLetterMessage.textContent = 'Thank you for subscribing!';
        newsLetterMessage.classList.remove('hidden', 'error-message');
        newsLetterMessage.classList.add('success-message');
        newsletterInput.value = '';
    }
})