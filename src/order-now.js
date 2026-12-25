import images from './images.js';
import { createElement, createInput, createImg } from './about.js';
import { menuItems } from './menu.js';

export function renderOrderOnlineFirstPage(content) {
    content.innerHTML = '';

    // F_P === First Page
    const orderOnlineFirstPageContainer = createElement('div', 'order-online-f_p-container');

    const orderOnlineFirstPageContent = createElement('div', 'order-online-f_p-content');

    const orderOnlineFirstPageTitle = createElement('h1', 'order-online-f_p-title', 'Order Online');

    const orderOnlineFirstPageAboutContainer = createElement('div', 'order-online-f_p-about-container');

    const orderOnlineFirstPageAboutTitle = createElement('h2', 'order-online-f_p-about-title', 'Your Favorite Coffee,');
    const orderOnlineFirstPageAboutSubtitle = createElement('h2', 'order-online-f_p-about-title', 'Just a Click Away.');
    const orderOnlineFirstPageAboutTextHigher = createElement('p', 'order-online-f_p-about-text', 'Enjoy the taste of Café Good Coffee from the comfort');
    const orderOnlineFirstPageAboutTextLower = createElement('p', 'order-online-f_p-about-text', 'Of your home. Fast, easy and convenient');

    const orderNowFirstPageAboutBtn = createElement('button', 'order-now-f_p-btn', 'Order Now');

    const orderOnlineFirstPageAboutServiceBenefitsContainer = createElement('div', 'order-online-f_p-about-service-benefits-container');

    const orderOnlineFirstPageFastDeliveryContainer = createElement('div', 'order-online-f_p-about-fast-delivery-container');

    const orderOnlineFirstPageFastDeliverySvgContainer = createElement('div', 'order-online-f_p-about-svg-container');
    const orderOnlineFirstPageFastDeliverySvg = createImg(images.fastDeliveryIcon, 'Fast Delivery SVG', 'order-online-f_p-about-fast-delivery-svg');

    const orderOnlineFirstPageFastDeliveryTitle = createElement('h2', 'order-online-f_p-about-service-benefits-title', 'Fast Delivery');
    const orderOnlineFirstPageFastDeliverySubtitle = createElement('p', 'order-online-f_p-about-service-benefits-subtitle', 'Get your order quickly.');

    const orderOnlineFirstPageSecurePaymentContainer = createElement('div', 'order-online-f_p-about-secure-payment-container');
    
    const orderOnlineFirstPageSecurePaymentSvgContainer = createElement('div', 'order-online-f_p-about-fast-delivery-svg-container');
    const orderOnlineFirstPageSecurePaymentSvg = createImg(images.securePaymentIcon, 'Secure Payment SVG', 'order-online-f_p-about-secure-payment-svg');

    const orderOnlineFirstPageSecurePaymentTitle = createElement('h2', 'order-online-f_p-about-service-benefits-title', 'Secure Payment');
    const orderOnlineFirstPageSecurePaymentSubtitle = createElement('p', 'order-online-f_p-about-service-benefits-subtitle', 'Shop with confidence.');

    const orderOnlineFirstPageSameGreatTasteContainer = createElement('div', 'order-online-f_p-about-same-great-taste-container');

    const orderOnlineFirstPageSameGreatTasteSvgContainer = createElement('div', 'order-online-f_p-about-svg-container');
    const orderOnlineFirstPageSameGreatTasteSvg = createImg(images.sameGreatCoffeeTasteIcon, 'Same Great Coffee Taste SVG', 'order-online-f_p-about-same-great-taste-svg');
    
    const orderOnlineFirstPageSameGreatTasteTitle = createElement('h2', 'order-online-f_p-about-service-benefits-title', 'Same Great Taste');
    const orderOnlineFirstPageSameGreatTasteSubtitle = createElement('p', 'order-online-f_p-about-service-benefits-subtitle', 'As in our café');

    const orderOnlineFirstPageHowItWorksContainer = createElement('div', 'order-online-f_p-how-it-works-container');

    const orderOnlineFirstPageHowItWorksTitle = createElement('h2', 'order-online-f_p-how-it-works-title', 'How It Works?');

    const orderOnlineFirstPageHowItWorksInstructionsContainer = createElement('div', 'order-online-f_p-how-it-works-instructions-container');
    
    const orderOnlineFirstPageHowItWorksInstruction1Container = createElement('div', 'order-online-f_p-how-it-works-instruction-1-container');

    const orderOnlineFirstPageHowItWorksInstruction1NumberContainer = createElement('div', 'order-online-f_p-how-it-works-intruction-number-container');
    const orderOnlineFirstPageHowItWorksInstruction1Number = createElement('h2', 'order-online-f_p-how-it-works-instruction-nubmer', '1');

    const orderOnlineFirstPageHowItWorksInstruction1TextContainer = createElement('div', 'order-online-f_p-how-it-works-intruction-text-container');
    
    const orderOnlineFirstPageHowItWorksInstruction1TextHigher = createElement('h3', 'order-online-f_p-how-it-works-intruction-text-higher', 'Browse Our Menu');
    const orderOnlineFirstPageHowItWorksInstruction1TextLower = createElement('p', 'order-online-f_p-how-it-works-intruction-text-lower', 'Choose your favorite menu.');

    const orderOnlineFirstPageHowItWorksInstruction1ArrowSvg = createImg(images.brownArrowIcon, 'Arrow SVG', 'order-online-f_p-how-it-works-instuction-1-arrow-svg');

    const orderOnlineFirstPageHowItWorksInstruction2Container = createElement('div', 'order-online-f_p-how-it-works-instruction-2-container');

    const orderOnlineFirstPageHowItWorksInstruction2NumberContainer = createElement('div', 'order-online-f_p-how-it-works-intruction-number-container');
    const orderOnlineFirstPageHowItWorksInstruction2Number = createElement('h2', 'order-online-f_p-how-it-works-instruction-nubmer', '2');

    const orderOnlineFirstPageHowItWorksInstruction2TextContainer = createElement('div', 'order-online-f_p-how-it-works-intruction-text-container');
    
    const orderOnlineFirstPageHowItWorksInstruction2TextHigher = createElement('h3', 'order-online-f_p-how-it-works-intruction-text-higher', 'Place Your Order');
    const orderOnlineFirstPageHowItWorksInstruction2TextLower = createElement('p', 'order-online-f_p-how-it-works-intruction-text-lower', 'Quick and easy.');

    const orderOnlineFirstPageHowItWorksInstruction2ArrowSvg = createImg(images.brownArrowIcon, 'Arrow SVG', 'order-online-f_p-how-it-works-instuction-2-arrow-svg');

    const orderOnlineFirstPageHowItWorksInstruction3Container = createElement('div', 'order-online-f_p-how-it-works-instrction-3-container');
    
    const orderOnlineFirstPageHowItWorksInstruction3NumberContainer = createElement('div', 'order-online-f_p-how-it-works-intruction-number-container');
    const orderOnlineFirstPageHowItWorksInstruction3Number = createElement('h2', 'order-online-f_p-how-it-works-instruction-nubmer', '3');

    const orderOnlineFirstPageHowItWorksInstruction3TextContainer = createElement('div', 'order-online-f_p-how-it-works-intruction-text-container');
    
    const orderOnlineFirstPageHowItWorksInstruction3TextHigher = createElement('h3', 'order-online-f_p-how-it-works-intruction-text-higher', 'Enjoy!');
    const orderOnlineFirstPageHowItWorksInstruction3TextLower = createElement('p', 'order-online-f_p-how-it-works-intruction-text-lower', `We'll take care of the rest.`);

    const orderOnlineFirstPageHowItWorksCoffeeCupSvg = createImg(images.brownCoffeeCupIcon, 'Coffee Cup Icon', 'order-online-f_p-how-it-works-coffee-cup-svg');

    const orderOnlineFirstPageQuote = createElement('p', 'order-online-f_p-quote',  'Café Good Coffee');

    orderOnlineFirstPageFastDeliverySvgContainer.appendChild(orderOnlineFirstPageFastDeliverySvg);

    orderOnlineFirstPageFastDeliveryContainer.append(orderOnlineFirstPageFastDeliverySvgContainer, orderOnlineFirstPageFastDeliveryTitle, orderOnlineFirstPageFastDeliverySubtitle);

    orderOnlineFirstPageSecurePaymentSvgContainer.appendChild(orderOnlineFirstPageSecurePaymentSvg);

    orderOnlineFirstPageSecurePaymentContainer.append(orderOnlineFirstPageSecurePaymentSvgContainer, orderOnlineFirstPageSecurePaymentTitle, orderOnlineFirstPageSecurePaymentSubtitle);

    orderOnlineFirstPageSameGreatTasteSvgContainer.appendChild(orderOnlineFirstPageSameGreatTasteSvg);

    orderOnlineFirstPageSameGreatTasteContainer.append(orderOnlineFirstPageSameGreatTasteSvgContainer, orderOnlineFirstPageSameGreatTasteTitle, orderOnlineFirstPageSameGreatTasteSubtitle)

    orderOnlineFirstPageAboutServiceBenefitsContainer.append(orderOnlineFirstPageFastDeliveryContainer, orderOnlineFirstPageSecurePaymentContainer, orderOnlineFirstPageSameGreatTasteContainer);

    orderOnlineFirstPageAboutContainer.append(orderOnlineFirstPageAboutTitle, orderOnlineFirstPageAboutSubtitle, orderOnlineFirstPageAboutTextHigher, orderOnlineFirstPageAboutTextLower, orderNowFirstPageAboutBtn, orderOnlineFirstPageAboutServiceBenefitsContainer);

    orderOnlineFirstPageHowItWorksInstruction1NumberContainer.append(orderOnlineFirstPageHowItWorksInstruction1Number);

    orderOnlineFirstPageHowItWorksInstruction1TextContainer.append(orderOnlineFirstPageHowItWorksInstruction1TextHigher, orderOnlineFirstPageHowItWorksInstruction1TextLower);

    orderOnlineFirstPageHowItWorksInstruction1Container.append(orderOnlineFirstPageHowItWorksInstruction1NumberContainer, orderOnlineFirstPageHowItWorksInstruction1TextContainer, orderOnlineFirstPageHowItWorksInstruction1ArrowSvg);
    
    orderOnlineFirstPageHowItWorksInstruction2NumberContainer.append(orderOnlineFirstPageHowItWorksInstruction2Number);

    orderOnlineFirstPageHowItWorksInstruction2TextContainer.append(orderOnlineFirstPageHowItWorksInstruction2TextHigher, orderOnlineFirstPageHowItWorksInstruction2TextLower);

    orderOnlineFirstPageHowItWorksInstruction2Container.append(orderOnlineFirstPageHowItWorksInstruction2NumberContainer, orderOnlineFirstPageHowItWorksInstruction2TextContainer, orderOnlineFirstPageHowItWorksInstruction2ArrowSvg);
   
    orderOnlineFirstPageHowItWorksInstruction3NumberContainer.append(orderOnlineFirstPageHowItWorksInstruction3Number);

    orderOnlineFirstPageHowItWorksInstruction3TextContainer.append(orderOnlineFirstPageHowItWorksInstruction3TextHigher, orderOnlineFirstPageHowItWorksInstruction3TextLower);

    orderOnlineFirstPageHowItWorksInstruction3Container.append(orderOnlineFirstPageHowItWorksInstruction3NumberContainer, orderOnlineFirstPageHowItWorksInstruction3TextContainer, orderOnlineFirstPageHowItWorksCoffeeCupSvg);

    orderOnlineFirstPageHowItWorksInstructionsContainer.append(orderOnlineFirstPageHowItWorksInstruction1Container, orderOnlineFirstPageHowItWorksInstruction2Container, orderOnlineFirstPageHowItWorksInstruction3Container)

    orderOnlineFirstPageHowItWorksContainer.append(orderOnlineFirstPageHowItWorksTitle, orderOnlineFirstPageHowItWorksInstructionsContainer);

    orderOnlineFirstPageContent.append(orderOnlineFirstPageTitle, orderOnlineFirstPageAboutContainer, orderOnlineFirstPageHowItWorksContainer, orderOnlineFirstPageQuote);

    orderOnlineFirstPageContainer.appendChild(orderOnlineFirstPageContent);

    content.appendChild(orderOnlineFirstPageContainer);
}

//  const orderOnlineFirstPage = createElement('', 'order-online-f_p-');