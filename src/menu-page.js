import images from './images.js';
import { menuItems } from './menu.js';
import { createElement, createInput, createImg } from './about.js'

export function filterItems(filterType, container) {
    container.innerHTML = '';

    const filteredItems = filterType === 'all' ? menuItems : menuItems.filter(item => item.type === filterType);
    filteredItems.forEach(item => {
        const productContainer = createElement('div', `menu-page-product-container`);

        const productImageContainer = createElement('div', `menu-page-product-img-container`);

        const productImage = createImg(item.image, `${item.name} Image`, `menu-page-product-img`);

        const productTextContainer = createElement('div', `menu-page-product-text-container`);

        const productName = createElement('p', `menu-page-product-name`, `${item.name}`);
        const productDescription = createElement('p', `menu-page-product-description`, `${item.description}`);
        const productPrice = createElement('p', `menu-page-product-price`, `${item.price}`);

        productImageContainer.appendChild(productImage);

        productTextContainer.append(productName, productDescription, productPrice);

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

    const menuPageFilterAllBtn = createElement('button', 'menu-page-filter-btn', 'All items');
    menuPageFilterAllBtn.classList.add('menu-page-filter-all-btn');
    const menuPageFilterCoffeeBtn = createElement('button', 'menu-page-filter-btn', 'Coffee');
    menuPageFilterCoffeeBtn.classList.add('menu-page-filter-coffee-btn');
    const menuPageFilterPastriesBtn = createElement('button', 'menu-page-filter-btn', 'Pastries');
    menuPageFilterPastriesBtn.classList.add('menu-page-filter-pastries-btn');
    const menuPageFilterDessertsBtn = createElement('button', 'menu-page-filter-btn', 'Desserts');
    menuPageFilterDessertsBtn.classList.add('menu-page-filter-desserts-btn');
    const menuPageFilterBeveragesBtn = createElement('button', 'menu-page-filter-btn', 'Beverages');
    menuPageFilterBeveragesBtn.classList.add('menu-page-filter-beverages-btn');

    const menuPageProductsContent = createElement('div', 'menu-page-products-content');

    menuItems.forEach(item => {
        const productContainer = createElement('div', `menu-page-product-container`);

        const productImageContainer = createElement('div', `menu-page-${item.class}-product-img-container`);

        const productImage = createImg(item.image, `${item.name} Image`, `menu-page-product-img`);

        const productTextContainer = createElement('div', `menu-page-product-text-container`);

        const productName = createElement('p', `menu-page-product-name`, `${item.name}`);
        const productDescription = createElement('p', `menu-page-product-description`, `${item.description}`);
        const productPrice = createElement('p', `menu-page-product-price`, `${item.price}`);

        productImageContainer.appendChild(productImage);

        productTextContainer.append(productName, productDescription, productPrice);

        productContainer.append(productImageContainer, productTextContainer);

        menuPageProductsContent.appendChild(productContainer);
    });

    const menuPageSpecialOfferContainer = createElement('div', 'menu-page-special-offer-container');

    const menuPageSpecialOfferTextContainer = createElement('div', 'menu-page-special-offer-text-container');

    const menuPageSpecialOfferTitle = createElement('h2', 'menu-page-special-offer-title', 'Special Offer');
    const menuPageSpecialOfferSubtitleHigher = createElement('h3', 'menu-page-special-offer-subtitle', 'Get 20% Off');
    const menuPageSpecialOfferSubtitleLower = createElement('h3', 'menu-page-special-offer-subtitle', 'on Our Pastries');
    const menuPageSpecialOfferAbout = createElement('p', 'menu-page-special-offer-about', 'Because life is better with sweeets.');
    const menuPageOrderNowBtn = createElement('button', 'menu-page-order-now-btn', 'Order Now');

    const menuPageCancelBtnContainer = createElement('div', 'menu-page-special-Offer-cancel-svg-container');

    const menuPageCancelSvg = createImg(images.cancelIcon, 'Cancel Button', 'menu-page-cancel-svg');

    menuPageLandingTextContainer.append(menuPageLandingTextOurMenu, menuPageLandingTextTitle, menuPageLandingTextSubtitle, menuPageLandingTextAbout, menuPageOrderOnlineBtn);

    menuPageLandingContainer.append(menuPageLandingTextContainer)

    menuPageFilterBtnsContainer.append(menuPageFilterAllBtn, menuPageFilterCoffeeBtn, menuPageFilterPastriesBtn, menuPageFilterDessertsBtn, menuPageFilterBeveragesBtn);

    menuPageProductsContainer.append(menuPageFilterBtnsContainer, menuPageProductsContent);

    menuPageSpecialOfferTextContainer.append(menuPageSpecialOfferTitle, menuPageSpecialOfferSubtitleHigher, menuPageSpecialOfferSubtitleLower, menuPageSpecialOfferAbout, menuPageOrderNowBtn);

    menuPageCancelBtnContainer.appendChild(menuPageCancelSvg);

    menuPageSpecialOfferContainer.append(menuPageSpecialOfferTextContainer, menuPageCancelBtnContainer);

    content.append(menuPageLandingContainer,  menuPageProductsContainer, menuPageSpecialOfferContainer);

     const allBtns = [
        menuPageFilterAllBtn, 
        menuPageFilterCoffeeBtn, 
        menuPageFilterPastriesBtn, 
        menuPageFilterDessertsBtn,
        menuPageFilterBeveragesBtn
     ];

     function setActiveBtn(targetBtn) {
        allBtns.forEach((btn) => btn.classList.remove('chosen'));
        targetBtn.classList.add('chosen');
     }

    setActiveBtn(menuPageFilterAllBtn);
    filterItems('all', menuPageProductsContent);

     menuPageFilterAllBtn.addEventListener('click', () => {
        setActiveBtn(menuPageFilterAllBtn);
        filterItems('all', menuPageProductsContent);
     });

     menuPageFilterCoffeeBtn.addEventListener('click', () => {
        setActiveBtn(menuPageFilterCoffeeBtn);
        filterItems('coffee', menuPageProductsContent);
     });

     menuPageFilterPastriesBtn.addEventListener('click', () => {
        setActiveBtn(menuPageFilterPastriesBtn);
        filterItems('pastries', menuPageProductsContent);
     });

     menuPageFilterDessertsBtn.addEventListener('click', () => {
        setActiveBtn(menuPageFilterDessertsBtn);
        filterItems('desserts', menuPageProductsContent);
     });

     menuPageFilterBeveragesBtn.addEventListener('click', () => {
        setActiveBtn(menuPageFilterBeveragesBtn);
        filterItems('beverages', menuPageProductsContent);
     });

    menuPageCancelSvg.addEventListener('click', () => {
        menuPageCancelSvg.closest('.menu-page-special-offer-container').classList.add('canceled');
    });
}