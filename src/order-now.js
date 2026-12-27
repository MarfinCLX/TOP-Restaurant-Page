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
    const orderOnlineFirstPageAboutTextLower = createElement('p', 'order-online-f_p-about-text', 'of your home. Fast, easy and convenient');

    const orderNowFirstPageAboutBtn = createElement('button', 'order-now-f_p-btn', 'Order Now');

    const orderOnlineFirstPageAboutServiceBenefitsContainer = createElement('div', 'order-online-f_p-about-service-benefits-container');

    const orderOnlineFirstPageFastDeliveryContainer = createElement('div', 'order-online-f_p-about-fast-delivery-container');

    const orderOnlineFirstPageFastDeliverySvgContainer = createElement('div', 'order-online-f_p-about-svg-container');
    const orderOnlineFirstPageFastDeliverySvg = createImg(images.fastDeliveryIcon, 'Fast Delivery SVG', 'order-online-f_p-about-fast-delivery-svg');

    const orderOnlineFirstPageFastDeliveryTitle = createElement('h2', 'order-online-f_p-about-service-benefits-title', 'Fast Delivery');
    const orderOnlineFirstPageFastDeliverySubtitle = createElement('p', 'order-online-f_p-about-service-benefits-subtitle', 'Get your order quickly.');

    const orderOnlineFirstPageSecurePaymentContainer = createElement('div', 'order-online-f_p-about-secure-payment-container');
    
    const orderOnlineFirstPageSecurePaymentSvgContainer = createElement('div', 'order-online-f_p-about-svg-container');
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

    const orderOnlineFirstPageHowItWorksInstruction3Container = createElement('div', 'order-online-f_p-how-it-works-instruction-3-container');
    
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

    let cart = [];

export function renderOrderOnlineSecondPage(content) {
    content.innerHTML = '';

    // ==================== DOM ELEMENTS ====================
    const container = createElement('div', 'order-online-s_p-container');
    const contentWrapper = createElement('div', 'order-online-s_p-content');

    // Header section
    const titleContainer = createElement('div', 'order-online-s_p-title-container');
    const title = createElement('h2', 'order-online-s_p-title', 'Order Online');
    const subtitle = createElement('h3', 'order-online-s_p-subtitle', 'Your Favorite Coffee, Delivered.');
    const about = createElement('p', 'order-online-s_p-about', 'Browse our menu, add your favourites to the cart and enjoy them at home.');

    const mainContentContainer = createElement('div', 'order-online-s_p-main-content-container');

    // Products section
    const productsContainer = createElement('div', 'order-online-s_p-products-container');
    const filterBtnsContainer = createElement('div', 'order-online-s_p-filter-btn-container');

    const btnAll = createElement('button', 'order-online-s_p-filter-btn', 'All items');
    btnAll.classList.add('order-online-s_p-filter-all-btn');
    btnAll.dataset.category = 'all';

    const btnCoffee = createElement('button', 'order-online-s_p-filter-btn', 'Coffee');
    btnCoffee.classList.add('order-online-s_p-filter-coffee-btn');
    btnCoffee.dataset.category = 'coffee';

    const btnPastries = createElement('button', 'order-online-s_p-filter-btn', 'Pastries');
    btnPastries.classList.add('order-online-s_p-filter-pastries-btn');
    btnPastries.dataset.category = 'pastries';

    const btnDesserts = createElement('button', 'order-online-s_p-filter-btn', 'Desserts');
    btnDesserts.classList.add('order-online-s_p-filter-desserts-btn');
    btnDesserts.dataset.category = 'desserts';

    const btnBeverages = createElement('button', 'order-online-s_p-filter-btn', 'Beverages');
    btnBeverages.classList.add('order-online-s_p-filter-beverages-btn');
    btnBeverages.dataset.category = 'beverages';

    const productsContent = createElement('div', 'order-online-s_p-products-content');

    // Cart section
    const cartContainer = createElement('div', 'order-online-s_p-cart-container');
    const inputContainer = createElement('div', 'order-online-s_p-input-container');
    const searchInput = createInput('text', 'order-online-s_p-input', 'Search for products...');

    const cartContent = createElement('div', 'order-online-s_p-cart-content');
    const cartHigher = createElement('div', 'order-online-s_p-cart-content-higher-part-container');
    const cartTitle = createElement('h2', 'order-online-s_p-cart-content-higher-title', 'Your Cart');
    const cartItems = createElement('div', 'order-online-s_p-cart-items');

    const cartLower = createElement('div', 'order-online-s_p-cart-content-lower-part-container');
    const totalTextContainer = createElement('div', 'order-online-s_p-cart-content-lower-part-total-text-container');
    const totalText = createElement('h2', 'order-online-s_p-cart-content-lower-part-total-text', 'Total:');
    const totalPrice = createElement('h2', 'order-online-s_p-cart-content-lower-part-total-price');
    const checkoutBtn = createElement('button', 'order-online-s_p-processed-to-checkout-btn', 'Processed to Checkout');

    // ==================== LOGIC ====================
    // NOTE: Search, filters, and cart logic were written with assistance.
    // This level was difficult for me — I am studying each part carefully.

    // Convert price to number (remove €, spaces, commas)
    function getPriceValue(price) {
        return Number(String(price).replace(/[^0-9.,]/g, '').replace(',', '.'));
    }

    // Format price: 23 → "€23.00"
    function formatPrice(price) {
        return `€${getPriceValue(price).toFixed(2)}`;
    }

    // Filter Btn's logic
     function filterItems(filterType, container) {
        if (container.length === 0) {
            const emptyMsg = createElement('h2', 'order-online-s_p-error-sms', 'Oops, products not found.');
            productsContent.appendChild(emptyMsg);
            return;
        }    
    
        container.innerHTML = '';

        const filteredItems = filterType === 'all' ? menuItems : menuItems.filter(item => item.type === filterType);
        filteredItems.forEach(item => {
            const card = createElement('div', 'order-online-s_p-product-container');

            const imgContainer = createElement('div', `order-online-s_p-product-img-container`);
            const img = createImg(item.image, `${item.name} Image`, 'order-online-s_p-product-img');

            const textContainer = createElement('div', 'order-online-s_p-product-text-container');
            const name = createElement('p', 'order-online-s_p-product-name', item.name);
            const descriptionContainer = createElement('div', 'order-online-s_p-product-description-container');
            const description = createElement('p', 'order-online-s_p-product-description', item.description);
            const price = createElement('p', 'order-online-s_p-product-price', formatPrice(item.price));
            const addBtn = createElement('button', 'order-online-s_p-add-to-cart-btn', 'Add to Cart');
            addBtn.dataset.id = item.id;

            imgContainer.appendChild(img);
            descriptionContainer.appendChild(description);
            textContainer.append(name, descriptionContainer, price, addBtn);
            card.append(imgContainer, textContainer);
            productsContent.appendChild(card)
        })
    }   

    // Render product cards
    function renderProducts(list) {
        productsContent.innerHTML = '';

        if (list.length === 0) {
            const emptyMsg = createElement('h2', 'order-online-s_p-error-sms', 'Oops, products not found.');
            productsContent.appendChild(emptyMsg);
            return;
        }

        list.forEach(item => {
            const card = createElement('div', 'order-online-s_p-product-container');

            const imgContainer = createElement('div', `order-online-s_p-${item.class}-product-img-container`);
            const img = createImg(item.image, `${item.name} Image`, 'order-online-s_p-product-img');

            const textContainer = createElement('div', 'order-online-s_p-product-text-container');
            const name = createElement('p', 'order-online-s_p-product-name', item.name);
            const descriptionContainer = createElement('div', 'order-online-s_p-product-description-container');
            const description = createElement('p', 'order-online-s_p-product-description', item.description);
            const price = createElement('p', 'order-online-s_p-product-price', formatPrice(item.price));
            const addBtn = createElement('button', 'order-online-s_p-add-to-cart-btn', 'Add to Cart');
            addBtn.dataset.id = item.id;

            imgContainer.appendChild(img);
            descriptionContainer.appendChild(description);
            textContainer.append(name, descriptionContainer, price, addBtn);
            card.append(imgContainer, textContainer);
            productsContent.appendChild(card);
        });
    }

    // Render cart items
    function renderCart() {
        cartItems.innerHTML = '';

        if (cart.length === 0) {
            const emptyImg = createImg(images.emptyCartCupIcon, 'Empty Cart SVG', 'order-online-s_p-cart-img');
            const emptyTextContainer = createElement('div', 'order-online-s_p-cart-text-container');
            const emptyText1 = createElement('p', 'order-online-s_p-cart-text-higher', 'Your cart is empty');
            const emptyText2 = createElement('p', 'order-online-s_p-cart-text-lower', 'Add some delicious items!');
            emptyTextContainer.append(emptyText1, emptyText2)
            cartItems.append(emptyImg, emptyTextContainer);
        } else {
            cart.forEach(product => {
                const item = createElement('div', 'order-online-s_p-cart-item-container');
                const itemImage = createImg(product.image, `${product.name} Image`, 'order-online-s_p-cart-item-product-img');
                const itemTextContainer = createElement('div', 'order-online-s_p-cart-item-text-container');
                const itemName = createElement('p', 'order-online-s_p-cart-item-name', product.name);
                const itemPrice = createElement('p', 'order-online-s_p-cart-item-price', formatPrice(product.price));
                const itemQty = createElement('p', 'order-online-s_p-cart-item-qty', `x${product.quantity}`);
                itemTextContainer.append(itemName, itemPrice, itemQty);
                item.append(itemImage, itemTextContainer);
                cartItems.appendChild(item);
            });
        }

        totalPrice.textContent = formatPrice(
            cart.reduce((sum, p) => sum + getPriceValue(p.price) * p.quantity, 0)
        );
    }

    // Add product to cart
    function addToCart(productId) {
        const product = menuItems.find(item => item.id === productId);
        if (!product) return;

        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        renderCart();
    }

    // ==================== DOM ASSEMBLY ====================
    titleContainer.append(title, subtitle, about);

    filterBtnsContainer.append(btnAll, btnCoffee, btnPastries, btnDesserts, btnBeverages);
    productsContainer.append(filterBtnsContainer, productsContent);

    inputContainer.appendChild(searchInput);

    cartHigher.append(cartTitle, cartItems);
    totalTextContainer.append(totalText, totalPrice);
    cartLower.append(totalTextContainer, checkoutBtn);
    cartContent.append(cartHigher, cartLower);
    cartContainer.append(inputContainer, cartContent);

    mainContentContainer.append(productsContainer, cartContainer)
    contentWrapper.append(titleContainer, mainContentContainer);
    container.appendChild(contentWrapper);
    content.appendChild(container);

    // ==================== EVENT LISTENERS ====================

    // Click on product card (add to cart)
    productsContent.addEventListener('click', (e) => {
        const btn = e.target.closest('.order-online-s_p-add-to-cart-btn');
        if (!btn) return;
        addToCart(Number(btn.dataset.id));
    });

    const allBtns = [
            btnAll, 
            btnCoffee,
            btnPastries,
            btnDesserts,
            btnBeverages
         ];
    
         function setActiveBtn(targetBtn) {
            allBtns.forEach((btn) => btn.classList.remove('chosen'));
            targetBtn.classList.add('chosen');
         }
    
        setActiveBtn(btnAll);
        filterItems('all', productsContent);
    
         btnAll.addEventListener('click', () => {
            setActiveBtn(btnAll);
            filterItems('all', productsContent);
         });
    
         btnCoffee.addEventListener('click', () => {
            setActiveBtn(btnCoffee);
            filterItems('coffee', productsContent);
         });
    
         btnPastries.addEventListener('click', () => {
            setActiveBtn(btnPastries);
            filterItems('pastries', productsContent);
         });
    
         btnDesserts.addEventListener('click', () => {
            setActiveBtn(btnDesserts);
            filterItems('desserts', productsContent);
         });
    
         btnBeverages.addEventListener('click', () => {
            setActiveBtn(btnBeverages);
            filterItems('beverages', productsContent);
         });

    // Search input
    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase().trim();
        const filtered = menuItems.filter(item => 
            item.name.toLowerCase().startsWith(value)
        );
        renderProducts(filtered);
    });

    // Initial render
    renderProducts(menuItems);
    renderCart();
}

export function renderCompleteYourOrderPage(content) {
    content.innerHTML = '';
}
//    const orderOnlineSecondPage = createElement('', 'order-online-s_p-');