import images from './images.js';
import { menuItems } from './menu.js';
import { createElement, createInput, createImg } from './about.js'

export function filterItems(filterType, container) {
    container.innerHTML = '';

    const filteredItems = menuItems.filter(item => item.filterType === filterType);
    filteredItems.forEach(item => {
        const productContainer = createElement('div', `menu-page-${item.class}-product-container`);

        const productImageContainer = createElement('div', `menu-page-${item.class}-product-img-container`);

        const productImage = createImg(item.image, `${item.name} Image`, `menu-page-${item.class}-product-img`);

        const productTextContainer = createElement('div', `menu-page-${item.class}-product-text-container`);

        const productName = createElement('p', `menu-page-${item.class}-product-name`, `${item.name}`);
        const productPrice = createElement('p', `menu-page-${item.class}-product-price`, `€${item.price}`);

        productImageContainer.appendChild(productImage);

        productTextContainer.append(productName, productPrice);

        productContainer.append(productImageContainer, productTextContainer);

        container.appendChild(productContainer);
    });
};

export function renderMenuPage(content) {
    content.innerHTML = '';

    const menuPageLandingContainer = createElement('div', 'menu-page-landing-container');

    const menuPageLandingTextContainer = createElement('div', 'menu-page-landing-text-container');

    const menuPageLandingTextOurMenu = createElement('h1', 'menu-page-landing-text-our-menu', 'Our Menu');
    const menuPageLandingTextTitle = createElement('h2', 'menu-page-landing-text-title', 'Delicious Choices,');
    const menuPageLandingTextSubtitle = createElement('h2', 'menu-page-landing-text-subtitle', 'Made With Love');
    const menuPageLandingTextAbout = createElement('p', 'menu-page-landing-text-about', 'Explore our selection of coffee, pastries and more.');
    const menuPageOrderOnlineBtn = createElement('button', 'menu-page-order-online-btn', 'Order Online');

    const menuPageProductsContainer = createElement('div', 'menu-page-products-container');

    const menuPageFilterBtnsContainer = createElement('div', 'menu-page-filter-btn-container');

    const menuPageFilterAllBtn = createElement('button', 'menu-page-filter-btn');
    const menuPageFilterCoffeeBtn = createElement('button', 'menu-page-filter-btn');
    const menuPageFilterPastriesBtn = createElement('button', 'menu-page-filter-btn');
    const menuPageFilterDessertsBtn = createElement('button', 'menu-page-filter-btn');
    const menuPageFilterBeveragesBtn = createElement('button', 'menu-page-filter-btn');

    const menuPageProductsContent = createElement('div', 'menu-page-products-content');

    menuItems.forEach(item => {
        const productContainer = createElement('div', `menu-page-${item.class}-product-container`);

        const productImageContainer = createElement('div', `menu-page-${item.class}-product-img-container`);

        const productImage = createImg(item.image, `${item.name} Image`, `menu-page-${item.class}-product-img`);

        const productTextContainer = createElement('div', `menu-page-${item.class}-product-text-container`);

        const productName = createElement('p', `menu-page-${item.class}-product-name`, `${item.name}`);
        const productPrice = createElement('p', `menu-page-${item.class}-product-price`, `${item.price}`);

        productImageContainer.appendChild(productImage);

        productTextContainer.append(productName, productPrice);

        productContainer.append(productImageContainer, productTextContainer);

        menuPageProductsContent.appendChild(productContainer);
    });

    const menuPageSpecialOfterContainer = createElement('div', 'menu-page-special-ofter-container');

    const menuPageSpecialOfterTextContainer = createElement('div', 'menu-page-special-ofter-text-container');

    const menuPageSpecialOfterTitle = createElement('h2', 'menu-page-special-offer-title', 'Special Ofter');
    const menuPageSpecialOfterSubtitleHigher = createElement('h3', 'menu-page-special-offer', 'Get 20% Off');
    const menuPageSpecialOfterSubtitleLower = createElement('h3', 'menu-page-special-offer-subtitle', 'on Our Pastries');
    const menuPageSpecialOfterAbout = createElement('p', 'menu-page-special-offer-about', 'Because life is better with sweeets.');
    const menuPageOrderNowBtn = createElement('button', 'menu-page-order-now-btn', 'Order Now');

    const menuPageCancelBtnContainer = createElement('div', 'menu-page-special-ofter-cancel-svg-container');

    const menuPageCancelBtn = createElement('button', 'menu-page-cancel-btn');
    const menuPageCancelSvg = createImg(images.cancelIcon, 'Cancel Button', 'menu-page-cancel-svg');

    menuPageLandingTextContainer.append(menuPageLandingTextOurMenu, menuPageLandingTextTitle, menuPageLandingTextSubtitle, menuPageLandingTextAbout, menuPageOrderOnlineBtn);

    menuPageLandingContainer.append(menuPageLandingTextContainer)

    menuPageFilterBtnsContainer.append(menuPageFilterAllBtn, menuPageFilterCoffeeBtn, menuPageFilterPastriesBtn, menuPageFilterDessertsBtn, menuPageFilterBeveragesBtn);

    menuPageProductsContainer.append(menuPageFilterBtnsContainer, menuPageProductsContent);

    menuPageCancelBtn.appendChild(menuPageCancelSvg);

    menuPageCancelBtnContainer.appendChild(menuPageCancelBtn);

    menuPageSpecialOfterTextContainer.append(menuPageSpecialOfterTitle, menuPageSpecialOfterSubtitleHigher, menuPageSpecialOfterSubtitleLower, menuPageSpecialOfterAbout, menuPageOrderNowBtn, menuPageCancelBtnContainer);

    menuPageSpecialOfterContainer.appendChild(menuPageSpecialOfterTextContainer);

    content.append(menuPageLandingContainer,  menuPageProductsContainer, menuPageSpecialOfterContainer);
}
    // const menuPage = createElement('', 'menu-page-');