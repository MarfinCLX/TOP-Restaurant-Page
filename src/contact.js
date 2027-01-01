import images from './images.js';
import { createElement, createInput, createImg } from './about.js'

export function renderContactPage(content) {
    content.innerHTML = '';

    const contactContainer = createElement('div', 'contact-container');

    const contactContent = createElement('div', 'contact-content');

    const contactTitleContainer = createElement('div', 'contact-title-container');

    const contactTitle = createElement('h1', 'contact-title', 'Contact');
    const contactSubtitle = createElement('h2', 'contact-subtitle', 'Get in touch with us.');
    const contactAbout = createElement('p', 'contact-about', `We'd love to hear from you! Reach out for any questions, reservations or feedback.`);

    const contactMainContentContainer = createElement('div', 'contact-main-content-container');

    const contactOurLocationContainer = createElement('div', 'contact-our-location-container');

    const contactOurLocationTitleContainer = createElement('div', 'contact-our-location-title-container');

    const contactOurLocationSvgContainer = createElement('div', 'contact-our-location-svg-container');
    const contactOurLocationSvg = createImg(images.whiteOurLocationPinIcon, 'Our Location SVG', 'contact-our-location-svg');

    const contactOurLocationTitle = createElement('h2', 'contact-our-location-title', 'Our Location');

    const contactOurLocationCafeImgContainer = createElement('div', 'contact-our-location-cafe-img-container');
    const contactOurLocationCafeImg = createImg(images.cofeRestaurantExteriorImage, 'Our Cafe Image', 'contact-our-location-cafe-img');

    const contactOurLocationInfoContainer = createElement('div', 'contact-our-location-info-container');

    const contactOurLocationAddressContainer = createElement('div', 'contact-our-location-address-container');
    
    const contactOurLocationAddressSvg = createImg(images.ourLocationIcon, 'Our Address SVG', 'contact-our-location-address-img');

    const contactOurLocationAddressTextContainer = createElement('div', 'contact-our-location-address-text-container');

    const contactOurLocationAddressTextHigher = createElement('p', 'contact-our-location-address-text', 'Av. Nossa Senhora da Encarnação, 123');
    const contactOurLocationAddressTextLower = createElement('p', 'contact-our-location-address-text', '2400-123 Leiria, Portugal');

    const contactOurLocationPostalCodeContainer = createElement('div', 'contact-our-location-postal-code-container');
    
    const contactOurLocationPostalCodeSvg = createImg(images.codigoPostalIcon, 'Postal Code SVG', 'contact-our-location-postal-code-img');

    const contactOurLocationPostalCodeTextContainer = createElement('div', 'contact-our-location-postal-code-text-container');

    const contactOurLocationPostalCodeTitle = createElement('p', 'contact-our-location-postal-code-title', 'Postal Code:');
    const contactOurLocationPostalCodeText = createElement('p', 'contact-our-location-postal-code-text', '2400-123 Leiria');
    
    const contactOurLocationPhoneNumberContainer = createElement('div', 'contact-our-location-phone-number-container');
    
    const contactOurLocationPhoneNumberSvg = createImg(images.phoneNumberIcon, 'Phone Number SVG', 'contact-our-location-phone-number-img');

    const contactOurLocationPhoneNumberTextContainer = createElement('div', 'contact-our-location-phone-number-text-container');

    const contactOurLocationPhoneNumberTextTitle = createElement('p', 'contact-our-location-phone-number-title', 'Phone Numbers:');
    const contactOurLocationPhoneNumberTextHigher = createElement('p', 'contact-our-location-phone-number-text', '+351 244 123 456');
    const contactOurLocationPhoneNumberTextLower = createElement('p', 'contact-our-location-phone-number-text', '+351 912 987 654');

    const contactOurLocationOnMapContainer = createElement('div', 'contact-our-location-on-map-container');
    
    const getDirectionsBtn = createElement('button', 'get-directions-btn', 'Get Directions');

    const contactSendUsMessageContainer = createElement('div', 'contact-send-us-message-container');

    const contactSendUsMessageTitleContainer = createElement('div', 'contact-send-us-message-title-container');

    const contactSendUsMessageSvgContainer = createElement('div', 'contact-send-us-message-img-container');
    const contactSendUsMessageSvg = createImg(images.sendUsMessageIcon, 'Send Us a Message SVG', 'contact-send-us-message-img');

    const contactSendUsMessageTitle = createElement('p', 'contact-send-us-message-title', 'Send Us a Message');

    const contactSendUsMessageForm = createElement('form', 'contact-send-message-form');
    contactSendUsMessageForm.id = 'send-us-message-form';

    const contactSendUsMessageFormWrapper = createElement('div', 'contact-send-us-message-form-wrapper');

    const contactSendUsMessageNameInput = createInput('text' ,'contact-send-us-message-name-input', 'Your Name *');
    contactSendUsMessageNameInput.required = true;

    const contactSendUsMessageEmailInput = createInput('email', 'contact-send-us-message-email-input', 'Your Email *');
    contactSendUsMessageEmailInput.required = true;

    const contactSendUsMessageSubjectSelectWrapper = createElement('div', 'contact-send-us-message-select-subject-wrapper');
    const contactSendUsMessageSubjectSelect = createElement('select', 'contact-send-us-message-select-subject');
    contactSendUsMessageSubjectSelect.id = 'select-subject';
    contactSendUsMessageSubjectSelect.name = 'select-subject';
    contactSendUsMessageSubjectSelect.required = true;
    contactSendUsMessageSubjectSelect.innerHTML = `
        <option value="" disabled selected>Select a Subject</option>
        <option value="general">General Inquiry</option>
        <option value="reservation">Reservation</option>
        <option value="feedback">Feedback</option>
        <option value="events">Events & Catering</option>
        <option value="partnership">Partnership</option>
        <option value="other">Other</option>
    `;

    const contactSendUsMessageTextarea = createElement('textarea', 'contact-send-us-message-textarea');
    contactSendUsMessageTextarea.minLength = 10;
    contactSendUsMessageTextarea.maxLength = 250;
    contactSendUsMessageTextarea.placeholder = 'Your Message *';
    contactSendUsMessageTextarea.required = true;

     const contactSendUsMessageTextareaCurrentLengthContainer = createElement('div', 'contact-send-us-message-textarea-current-length-container');

    const currentLengthText = createElement('p', 'current-length-textarea');
    currentLengthText.textContent = 0;

    const slashText = createElement('p', 'current-length-slash', '/')

    const maxLengthText = createElement('p', 'max-length-textarea');
    maxLengthText.textContent = 250;

    contactSendUsMessageTextareaCurrentLengthContainer.append(currentLengthText, slashText, maxLengthText);

    contactSendUsMessageTextarea.addEventListener('input', () => {
        const current = contactSendUsMessageTextarea.value.length;
        const max = contactSendUsMessageTextarea.maxLength;

        currentLengthText.textContent = current;
        maxLengthText.textContent = max;
    });

    const sendUsMessageBtn = createElement('button', 'send-us-message-btn', 'Send Message');
    sendUsMessageBtn.type = 'submit';

    contactTitleContainer.append(contactTitle, contactSubtitle, contactAbout);

    contactOurLocationSvgContainer.appendChild(contactOurLocationSvg);

    contactOurLocationTitleContainer.append(contactOurLocationSvgContainer, contactOurLocationTitle);

    contactOurLocationCafeImgContainer.append(contactOurLocationCafeImg);

    contactOurLocationAddressTextContainer.append(contactOurLocationAddressTextHigher, contactOurLocationAddressTextLower);

    contactOurLocationAddressContainer.append(contactOurLocationAddressSvg, contactOurLocationAddressTextContainer);

    contactOurLocationPostalCodeTextContainer.append(contactOurLocationPostalCodeTitle, contactOurLocationPostalCodeText);

    contactOurLocationPostalCodeContainer.append(contactOurLocationPostalCodeSvg, contactOurLocationPostalCodeTextContainer);

    contactOurLocationPhoneNumberTextContainer.append(contactOurLocationPhoneNumberTextTitle, contactOurLocationPhoneNumberTextHigher, contactOurLocationPhoneNumberTextLower);

    contactOurLocationPhoneNumberContainer.append(contactOurLocationPhoneNumberSvg, contactOurLocationPhoneNumberTextContainer);

    contactOurLocationInfoContainer.append(contactOurLocationAddressContainer, contactOurLocationPostalCodeContainer, contactOurLocationPhoneNumberContainer);

    contactOurLocationContainer.append(contactOurLocationTitleContainer, contactOurLocationCafeImgContainer, contactOurLocationInfoContainer);

    contactOurLocationOnMapContainer.appendChild(getDirectionsBtn);

    contactSendUsMessageSvgContainer.appendChild(contactSendUsMessageSvg);

    contactSendUsMessageTitleContainer.append(contactSendUsMessageSvgContainer, contactSendUsMessageTitle);

    contactSendUsMessageSubjectSelectWrapper.appendChild(contactSendUsMessageSubjectSelect);

    contactSendUsMessageFormWrapper.append(contactSendUsMessageNameInput, contactSendUsMessageEmailInput, contactSendUsMessageSubjectSelectWrapper, contactSendUsMessageTextarea, contactSendUsMessageTextareaCurrentLengthContainer, sendUsMessageBtn);

    contactSendUsMessageForm.appendChild(contactSendUsMessageFormWrapper);

    contactSendUsMessageContainer.append(contactSendUsMessageTitleContainer, contactSendUsMessageForm);

    contactMainContentContainer.append(contactOurLocationContainer, contactOurLocationOnMapContainer, contactSendUsMessageContainer)

    contactContent.append(contactTitleContainer, contactMainContentContainer);

    contactContainer.appendChild(contactContent);

    content.appendChild(contactContainer);
}

//  const contactSendUsMessage = createElement('', 'contact-send-us-message-');