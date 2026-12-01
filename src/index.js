import './style.css';
import {menuItems} from './menu.js'
import images from './images.js';
import renderHomePage from './home.js';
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

const content = document.getElementById('content');

renderHomePage(content);