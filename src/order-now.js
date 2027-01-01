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

export let cart = [];

// Convert price to number (remove €, spaces, commas)
function getPriceValue(price) {
    return Number(String(price).replace(/[^0-9.,]/g, '').replace(',', '.'));
}

// Format price: 23 → "€23.00"
function formatPrice(price) {
    return `€${getPriceValue(price).toFixed(2)}`;
}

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
    const errorMessage = createElement('p', 'order-online-error-message', 'Firsty, add any product!');
    errorMessage.classList.add('hidden');

    // ==================== LOGIC ====================
    // NOTE: Search, filters, and cart logic were written with assistance.
    // This level was difficult for me — I am studying each part carefully.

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
                const itemAboutContainer = createElement('div', 'order-online-s_p-cart-item-about-container');
                const itemTextContainer = createElement('div', 'order-online-s_p-cart-item-text-container');
                const itemName = createElement('p', 'order-online-s_p-cart-item-name', product.name);
                const itemQty = createElement('p', 'order-online-s_p-cart-item-qty', `x${product.quantity}`);
                const itemPriceContainer = createElement('div', 'order-online-s_p-cart-item-price-container');
                const itemPrice = createElement('p', 'order-online-s_p-cart-item-price', formatPrice(product.price));
                itemTextContainer.append(itemName, itemQty);
                itemPriceContainer.appendChild(itemPrice);
                itemAboutContainer.append(itemTextContainer, itemPriceContainer);
                item.append(itemImage, itemAboutContainer);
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
    cartLower.append(totalTextContainer, checkoutBtn, errorMessage);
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

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            errorMessage.classList.remove('hidden');
            errorMessage.classList.add('show-error');
        }
    })
}

export function renderCompleteYourOrderPage(content) {
    content.innerHTML = '';

    const completeYourOrderContainer = createElement('div', 'complete-your-order-container');

    const completeYourOrderContent = createElement('div', 'complete-your-order-content');

    const completeYourOrderTitleContainer = createElement('div', 'complete-your-order-title-container');

    const completeYourOrderTitle = createElement('h1', 'complete-your-order-title', 'Chekcout');

    const completeYourOrderSubtitle = createElement('h2', 'complete-your-order-subtitle', 'Complete Your Order');

    const completeYourOrderAbout = createElement('p', 'complete-your-order-about', 'Fill in your details and confirm your order.');

    const completeYourOrderMainContentContainer = createElement('div', 'complete-your-order-main-content-container');

    const completeYourOrderDeliveryInfo = createElement('div', 'complete-your-order-delivery-info');

    const completeYourOrderDeliveryMethodContainer = createElement('div', 'complete-your-order-delivery-method-contrainer');

    const completeYourOrderDeliveryMethodTitleContainer = createElement('div', 'complete-your-order-delivery-method-title-container');
    
    const completeYourOrderDeliveryMethodTitleInstructionNumberContainer = createElement('div', 'complete-your-order-instruction-number-container');
    
    const completeYourOrderDeliveryMethodTitleInstructionNumber = createElement('p', 'complete-your-order-instruciton-number', '1');
    
    const completeYourOrderDeliveryMethodTitle = createElement('p', 'complete-your-order-delivery-method-title', 'Delivery Method');

    const completeYourOrderDeliveryMethodChoicesContainer = createElement('div', 'complete-your-order-method-delivery-choices-container');

    const completeYourOrderHomeDeliveryMethodContainer = createElement('div', 'complete-your-order-home-delivery-method-container');
    completeYourOrderHomeDeliveryMethodContainer.classList.add('chosen');

    const completeYourOrderHomeDeliveryMethodRadio = createInput('radio', 'complete-your-order-home-delivery-method-radio');
    completeYourOrderHomeDeliveryMethodRadio.name = 'delivery-method';
    completeYourOrderHomeDeliveryMethodRadio.checked = true;

    const completeYourOrderHomeDeliveryMethodTextContainer = createElement('div', 'complete-your-order-home-delivery-method-text-container');

    const completeYourOrderHomeDeliveryMethodSvg = createImg(images.scooterIcon, 'Scooter SVG', 'complete-your-order-home-delivery-method-img');
    
    const completeYourOrderHomeDeliveryMethodTextWrapper = createElement('div', 'complete-your-order-home-delivery-method-text-wrapper');
    const completeYourOrderHomeDeliveryMethodTextHigher = createElement('h2', 'complete-your-order-home-delivery-method-text-higher', 'Home Delivery');
    const completeYourOrderHomeDeliveryMethodTextLower = createElement('p', 'complete-your-order-home-delivery-method-text-lower', 'Get your order at home.');
   
    const completeYourPickUpInStoreMethodContainer = createElement('div', 'complete-your-order-pick-up-in-store-method-container');
    
    const completeYourPickUpInStoreMethodRadio = createInput('radio', 'complete-your-order-pick-up-in-store-method-radio');
    completeYourPickUpInStoreMethodRadio.name = 'delivery-method';

    const completeYourPickUpInStoreMethodTextContainer = createElement('div', 'complete-your-order-pick-up-in-store-method-text-container');

    const completeYourPickUpInStoreMethodSvg = createImg(images.shoppingBagIcon, 'Shopping Bag SVG', 'complete-your-order-pick-up-in-store-method-img');
    
    const completeYourPickUpInStoreMethodTextWrapper = createElement('div', 'complete-your-order-pick-up-in-store-method-text-wrapper');
    const completeYourPickUpInStoreMethodTextHigher = createElement('h2', 'complete-your-order-pick-up-in-store-method-higher', 'Pick Up In Store');
    const completeYourPickUpInStoreMethodTextLower = createElement('p', 'complete-your-order-pick-up-in-store-method-text-lower', 'Collect your order at our café.')

    const completeYourOrderYourDetailsContainer = createElement('div', 'complete-your-order-your-details-container');

    const completeYourOrderYourDetailsTitleContainer = createElement('div', 'complete-your-order-your-details-title-container');

    const completeYourOrderYourDetailsInstructionNumberContainer = createElement('div', 'complete-your-order-instruction-number-container');

    const completeYourOrderYourDetailsInstructionNumber = createElement('p', 'complete-your-order-instruction-number', '2');

    const completeYourOrderYourDetailsTitle = createElement('p', 'complete-your-order-your-details-online-title', 'Your Details');

    const completeYourOrderFormContainer = createElement('div', 'complete-your-order-form-container');

    const completeYourOrderForm = createElement('form', 'complete-your-order-form');
    completeYourOrderForm.id = 'order-form';

    const completeYourOrderFormWrapper = createElement('div', 'complete-your-order-form-wrapper');

    const completeYourOrderFullNameFormContainer = createElement('div', 'complete-your-order-form-container');

    const completeYourOrderFullNameLabel = createElement('label', 'complete-your-order-label', 'Full Name *');
    completeYourOrderFullNameLabel.htmlFor = 'nameInput';

    const completeYourOrderFullNameInput = createInput('text', 'complete-your-order-form-input', 'Jonh Doe');
    completeYourOrderFullNameInput.id = 'nameInput';
    completeYourOrderFullNameInput.required = true;

    const completeYourOrderEmailAddressFormContainer = createElement('div', 'complete-your-order-form-container');

    const completeYourOrderEmailAddressLabel = createElement('label', 'complete-your-order-label', 'Email Address *');
    completeYourOrderEmailAddressLabel.htmlFor = 'emailInput';

    const completeYourOrderEmailAddressInput = createInput('email', 'complete-your-order-form-input', 'you@example.com');
    completeYourOrderEmailAddressInput.id = 'emailInput';
    completeYourOrderEmailAddressInput.required = true;

    const completeYourOrderPhoneNumberFormContainer = createElement('div', 'complete-your-order-form-container');

    const completeYourOrderPhoneNumberLabel = createElement('label', 'complete-your-order-label', 'Phone Number *');
    completeYourOrderPhoneNumberLabel.htmlFor = 'phoneNumberInput';

    const completeYourOrderPhoneNumberInput = createInput('tel', 'complete-your-order-form-input', '+351 123 456 789');
    completeYourOrderPhoneNumberInput.id = 'phoneNumberInput';
    completeYourOrderPhoneNumberInput.required = true;
    completeYourOrderPhoneNumberInput.minLength = 12;
    completeYourOrderPhoneNumberInput.maxLength = 12;

    const completeYourOrderDeliveryAddressFormContainer = createElement('div', 'complete-your-order-form-container');

    const completeYourOrderDeliveryAddressLabel = createElement('label', 'complete-your-order-label', 'Delivery Address *');
    completeYourOrderDeliveryAddressLabel.htmlFor = 'deliveryAddressInput';

    const completeYourOrderDeliveryAddressInput = createInput('text', 'complete-your-order-form-input', 'Street, Number, City');
    completeYourOrderDeliveryAddressInput.id = 'deliveryAddressInput';
    completeYourOrderDeliveryAddressInput.required = true;

    const completeYourOrderPaymentMethodContainer = createElement('div', 'complete-your-order-payment-method-container');

    const completeYourOrderPaymentMethodTitleContainer = createElement('div', 'complete-your-order-payment-method-title-container');

    const completeYourOrderPaymentMethodInstructionNumberContainer = createElement('div', 'complete-your-order-instruction-number-container');

    const completeYourOrderPaymentMethodInstructionNumber = createElement('p', 'complete-your-order-instruction-number', '3');

    const completeYourOrderPaymentMethodTitle = createElement('p', 'complete-your-order-payment-method-online-title', 'Payment Method');

     const completeYourOrderPaymentMethodChoicesContainer = createElement('div', 'complete-your-order-payment-method-choices-container');

    const completeYourOrderCreditCardMethodContainer = createElement('div', 'complete-your-order-credit-card-method-container');
    completeYourOrderCreditCardMethodContainer.classList.add('chosen');

    const completeYourOrderCreditCardMethodRadio = createInput('radio', 'complete-your-order-credit-card-method-radio');
    completeYourOrderCreditCardMethodRadio.name = 'payment-method';
    completeYourOrderCreditCardMethodRadio.checked = true;

    const completeYourOrderCreditCardMethodTextContainer = createElement('div', 'complete-your-order-credit-card-method-text-container');

    const completeYourOrderCreditCardMethodTextHigher = createElement('h2', 'complete-your-order-credit-card-method-text-higher', 'Credit Card');
    const completeYourOrderCreditCardMethodTextLower = createElement('p', 'complete-your-order-credit-card-method-text-lower', 'Visa, Mastercard, etc.')

    const completeYourOrderPayPalMethodContainer = createElement('div', 'complete-your-order-paypal-method-container');
    
    const completeYourOrderPayPalMethodRadio = createInput('radio', 'complete-your-order-paypal-method-radio');
    completeYourOrderPayPalMethodRadio.name = 'payment-method';

    const completeYourOrderPayPalMethodTextContainer = createElement('div', 'complete-your-order-paypal-method-text-container');
    
    const completeYourOrderPayPalMethodTextHigherContainer = createElement('div', 'complete-your-order-paypal-method-text-higher-container');

    const completeYourOrderPayPalMethodSvg = createImg(images.payPalIcon, 'PayPal Icon', 'complete-your-order-paypal-method-img');
    const completeYourOrderPayPalMethodTextHigher = createElement('h2', 'complete-your-order-paypal-method-text-higher', 'PayPal');
    
    const completeYourOrderPayPalMethodTextLower = createElement('p', 'complete-your-order-paypal-method-text-lower', 'Pay securely with PayPal');

    const completeYourOrderCashMethodContainer = createElement('div', 'complete-your-order-cash-method-container');
    
    const completeYourOrderCashMethodRadio = createInput('radio', 'complete-your-order-cash-method-radio');
    completeYourOrderCashMethodRadio.name = 'payment-method';

    const completeYourOrderCashMethodTextContainer = createElement('div', 'complete-your-order-cash-method-text-container');
    
    const completeYourOrderCashMethodTextHigher = createElement('h2', 'complete-your-order-cash-method-text-higher', 'Cash on Delivery');
    const completeYourOrderCashMethodTextLower = createElement('p', 'complete-your-order-cash-method-text-lower', 'Pay when you recieve.')

    const completeYourOrderSummaryContainer = createElement('div', 'complete-your-order-summary-container');

    const completeYourOrderSummaryTitle = createElement('h2', 'complete-your-order-summary-title', 'Order Summary');

    const completeYourOrderCartContainer = createElement('div', 'complete-your-order-cart-container');

    cart.forEach(product => {
        const item = createElement('div', 'complete-your-order-cart-item-container');
        const itemImage = createImg(product.image, `${product.name} Image`, 'complete-your-order-cart-item-product-img');
        const itemAboutContainer = createElement('div', 'complete-your-order-cart-item-about-container');
        const itemTextContainer = createElement('div', 'complete-your-order-cart-item-text-container');
        const itemName = createElement('p', 'complete-your-order-cart-item-name', product.name);
        const itemQty = createElement('p', 'complete-your-order-cart-item-qty', `x${product.quantity}`);
        const itemPriceContainer = createElement('div', 'complete-your-order-cart-item-price-container');
        const itemPrice = createElement('p', 'complete-your-order-cart-item-price', formatPrice(product.price));
        itemTextContainer.append(itemName, itemQty);
        itemPriceContainer.appendChild(itemPrice);
        itemAboutContainer.append(itemTextContainer, itemPriceContainer);
        item.append(itemImage, itemAboutContainer);
        completeYourOrderCartContainer.appendChild(item);
    })

    const completeYourOrderTotalPriceWrapper = createElement('div', 'complete-your-order-total-price-wrapper');

    const completeYourOrderSubtotalPriceContainer = createElement('div', 'complete-your-order-subtotal-price-container');

    const completeYourOrderSubtotalTitle = createElement('p', 'complete-your-order-subtotal-text', 'Subtotal:');
    const completeYourOrderSubtotalPrice = createElement('p', 'complete-your-order-subtotal-price');
    completeYourOrderSubtotalPrice.textContent = formatPrice(
        cart.reduce((sum, p) => sum + getPriceValue(p.price) * p.quantity, 0)
    );

    const completeYourOrderDeliveryPriceContainer = createElement('div', 'complete-your-order-delivery-fee-price-container');

    const completeYourOrderDeliveryTitle = createElement('p', 'complete-your-order-delivery-fee-text', 'Delivery Fee:');
    const completeYourOrderDeliveryPrice = createElement('p', 'complete-your-order-delivery-fee-price', '€' + 1.50 + '0');

    const completeYourOrderTotalPriceContainer = createElement('div', 'complete-your-order-total-price-container');

    const completeYourOrderTotalPriceTitle = createElement('p', 'complete-your-order-total-price-text', 'Total:');
    const completeYourOrderTotalPrice = createElement('p', 'complete-your-order-total-price');
        
        if (!completeYourPickUpInStoreMethodRadio.checked) {
                completeYourOrderTotalPrice.textContent = formatPrice(
                    cart.reduce((sum, p) => sum + getPriceValue(p.price) * p.quantity, 0) + 1.50
                );
                completeYourOrderDeliveryTitle.classList.remove('crossed-out');
                completeYourOrderDeliveryPrice.classList.remove('crossed-out');
        } else if (completeYourPickUpInStoreMethodRadio.checked) {
            completeYourOrderTotalPrice.textContent = formatPrice(
                cart.reduce((sum, p) => sum + getPriceValue(p.price) * p.quantity, 0)
            );
            completeYourOrderDeliveryTitle.classList.add('crossed-out');
            completeYourOrderDeliveryPrice.classList.add('crossed-out');
        }

    const placeOrderBtn = createElement('button', 'place-order-btn', 'Place Order');
    placeOrderBtn.type = 'submit';
    placeOrderBtn.setAttribute('form', 'order-form')

    const completeYourOrderSafeText = createElement('p', 'complete-your-order-safe-and-secure-text', 'Your information is safe and secure.');

    completeYourOrderTitleContainer.append(completeYourOrderTitle, completeYourOrderSubtitle, completeYourOrderAbout);

    completeYourOrderDeliveryMethodTitleInstructionNumberContainer.appendChild(completeYourOrderDeliveryMethodTitleInstructionNumber);

    completeYourOrderDeliveryMethodTitleContainer.append(completeYourOrderDeliveryMethodTitleInstructionNumberContainer, completeYourOrderDeliveryMethodTitle);

    completeYourOrderHomeDeliveryMethodTextWrapper.append(completeYourOrderHomeDeliveryMethodTextHigher, completeYourOrderHomeDeliveryMethodTextLower);

    completeYourOrderHomeDeliveryMethodTextContainer.append(completeYourOrderHomeDeliveryMethodSvg, completeYourOrderHomeDeliveryMethodTextWrapper);

    completeYourOrderHomeDeliveryMethodContainer.append(completeYourOrderHomeDeliveryMethodRadio, completeYourOrderHomeDeliveryMethodTextContainer);

    completeYourPickUpInStoreMethodTextWrapper.append(completeYourPickUpInStoreMethodTextHigher, completeYourPickUpInStoreMethodTextLower);

    completeYourPickUpInStoreMethodTextContainer.append(completeYourPickUpInStoreMethodSvg, completeYourPickUpInStoreMethodTextWrapper)

    completeYourPickUpInStoreMethodContainer.append(completeYourPickUpInStoreMethodRadio, completeYourPickUpInStoreMethodTextContainer);

    completeYourOrderDeliveryMethodChoicesContainer.append(completeYourOrderHomeDeliveryMethodContainer, completeYourPickUpInStoreMethodContainer);

    completeYourOrderDeliveryMethodContainer.append(completeYourOrderDeliveryMethodTitleContainer, completeYourOrderDeliveryMethodChoicesContainer);

    completeYourOrderYourDetailsInstructionNumberContainer.appendChild(completeYourOrderYourDetailsInstructionNumber);

    completeYourOrderYourDetailsTitleContainer.append(completeYourOrderYourDetailsInstructionNumberContainer, completeYourOrderYourDetailsTitle);

    completeYourOrderFullNameFormContainer.append(completeYourOrderFullNameLabel, completeYourOrderFullNameInput);

    completeYourOrderEmailAddressFormContainer.append(completeYourOrderEmailAddressLabel, completeYourOrderEmailAddressInput);

    completeYourOrderPhoneNumberFormContainer.append(completeYourOrderPhoneNumberLabel, completeYourOrderPhoneNumberInput);

    completeYourOrderDeliveryAddressFormContainer.append(completeYourOrderDeliveryAddressLabel, completeYourOrderDeliveryAddressInput);

    completeYourOrderFormWrapper.append(completeYourOrderFullNameFormContainer, completeYourOrderEmailAddressFormContainer, completeYourOrderPhoneNumberFormContainer, completeYourOrderDeliveryAddressFormContainer);

    completeYourOrderForm.appendChild(completeYourOrderFormWrapper);

    completeYourOrderFormContainer.appendChild(completeYourOrderForm);

    completeYourOrderPaymentMethodInstructionNumberContainer.append(completeYourOrderPaymentMethodInstructionNumber);

    completeYourOrderPaymentMethodTitleContainer.append(completeYourOrderPaymentMethodInstructionNumberContainer, completeYourOrderPaymentMethodTitle);

    completeYourOrderCreditCardMethodTextContainer.append(completeYourOrderCreditCardMethodTextHigher, completeYourOrderCreditCardMethodTextLower);

    completeYourOrderCreditCardMethodContainer.append(completeYourOrderCreditCardMethodRadio, completeYourOrderCreditCardMethodTextContainer);

    completeYourOrderPayPalMethodTextHigherContainer.append(completeYourOrderPayPalMethodSvg, completeYourOrderPayPalMethodTextHigher);

    completeYourOrderPayPalMethodTextContainer.append(completeYourOrderPayPalMethodTextHigherContainer, completeYourOrderPayPalMethodTextLower);

    completeYourOrderPayPalMethodContainer.append(completeYourOrderPayPalMethodRadio, completeYourOrderPayPalMethodTextContainer);

    completeYourOrderCashMethodTextContainer.append(completeYourOrderCashMethodTextHigher, completeYourOrderCashMethodTextLower);

    completeYourOrderCashMethodContainer.append(completeYourOrderCashMethodRadio, completeYourOrderCashMethodTextContainer);

    completeYourOrderPaymentMethodChoicesContainer.append(completeYourOrderCreditCardMethodContainer, completeYourOrderPayPalMethodContainer, completeYourOrderCashMethodContainer);

    completeYourOrderPaymentMethodContainer.append(completeYourOrderPaymentMethodTitleContainer, completeYourOrderPaymentMethodChoicesContainer);

    completeYourOrderYourDetailsContainer.append(completeYourOrderYourDetailsTitleContainer, completeYourOrderFormContainer);

    completeYourOrderDeliveryInfo.append(completeYourOrderDeliveryMethodContainer, completeYourOrderYourDetailsContainer, completeYourOrderPaymentMethodContainer);

    completeYourOrderSubtotalPriceContainer.append(completeYourOrderSubtotalTitle, completeYourOrderSubtotalPrice);

    completeYourOrderDeliveryPriceContainer.append(completeYourOrderDeliveryTitle, completeYourOrderDeliveryPrice);

    completeYourOrderTotalPriceContainer.append(completeYourOrderTotalPriceTitle, completeYourOrderTotalPrice);

    completeYourOrderTotalPriceWrapper.append(completeYourOrderSubtotalPriceContainer, completeYourOrderDeliveryPriceContainer, completeYourOrderTotalPriceContainer);

    completeYourOrderSummaryContainer.append(completeYourOrderSummaryTitle, completeYourOrderCartContainer, completeYourOrderTotalPriceWrapper, placeOrderBtn, completeYourOrderSafeText);

    completeYourOrderMainContentContainer.append(completeYourOrderDeliveryInfo, completeYourOrderSummaryContainer);

    completeYourOrderContent.append(completeYourOrderTitleContainer, completeYourOrderMainContentContainer);

    completeYourOrderContainer.appendChild(completeYourOrderContent);

    content.appendChild(completeYourOrderContainer);

    completeYourOrderDeliveryMethodChoicesContainer.addEventListener('click', (e) => {
        if (!e.target.matches('.complete-your-order-home-delivery-method-radio') && !e.target.matches('.complete-your-order-pick-up-in-store-method-radio')) {
            return;
        } else if (completeYourOrderHomeDeliveryMethodRadio.checked) {
            completeYourPickUpInStoreMethodContainer.classList.remove('chosen');
            completeYourOrderHomeDeliveryMethodContainer.classList.add('chosen');
        } else if (completeYourPickUpInStoreMethodRadio.checked) {
            completeYourOrderHomeDeliveryMethodContainer.classList.remove('chosen');
            completeYourPickUpInStoreMethodContainer.classList.add('chosen');
        }

        if (completeYourPickUpInStoreMethodContainer.classList.contains('chosen')) {
            completeYourOrderDeliveryAddressInput.disabled = true;
            completeYourOrderDeliveryAddressInput.required = false;
        } else {
            completeYourOrderDeliveryAddressInput.disabled = false;
            completeYourOrderDeliveryAddressInput.required = true;
    }
    });

    completeYourOrderPaymentMethodChoicesContainer.addEventListener('click', (e) => {
        if (!e.target.matches('.complete-your-order-credit-card-method-radio') && !e.target.matches('.complete-your-order-paypal-method-radio') && 
            !e.target.matches('.complete-your-order-cash-method-radio')) {
            return;
        } else if (completeYourOrderCreditCardMethodRadio.checked) {
            completeYourOrderCashMethodContainer.classList.remove('chosen');
            completeYourOrderPayPalMethodContainer.classList.remove('chosen')
            completeYourOrderCreditCardMethodContainer.classList.add('chosen');
        } else if (completeYourOrderPayPalMethodRadio.checked) {
            completeYourOrderCashMethodContainer.classList.remove('chosen');
            completeYourOrderCreditCardMethodContainer.classList.remove('chosen');
            completeYourOrderPayPalMethodContainer.classList.add('chosen');
        } else if (completeYourOrderCashMethodRadio.checked) {
            completeYourOrderPayPalMethodContainer.classList.remove('chosen');
            completeYourOrderCreditCardMethodContainer.classList.remove('chosen');
            completeYourOrderCashMethodContainer.classList.add('chosen');
        }
    })

    completeYourOrderMainContentContainer.addEventListener('click', (e) => {        
        if (!completeYourPickUpInStoreMethodRadio.checked) {
                completeYourOrderTotalPrice.textContent = formatPrice(
                    cart.reduce((sum, p) => sum + getPriceValue(p.price) * p.quantity, 0) + 1.50
                );
                completeYourOrderDeliveryTitle.classList.remove('crossed-out');
                completeYourOrderDeliveryPrice.classList.remove('crossed-out');
        } else if (completeYourPickUpInStoreMethodRadio.checked) {
            completeYourOrderTotalPrice.textContent = formatPrice(
                cart.reduce((sum, p) => sum + getPriceValue(p.price) * p.quantity, 0)
            );
            completeYourOrderDeliveryTitle.classList.add('crossed-out');
            completeYourOrderDeliveryPrice.classList.add('crossed-out');
        };
    });

    completeYourOrderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        renderSucessPaymentPage(content)
    });
}

    function renderSucessPaymentPage(content) {
    content.innerHTML = '';

    const successPaymentContainer = createElement('div', 'success-payment-container');
    successPaymentContainer.innerHTML = `
        <div class="success-payment-svg-container" role="status">
        <svg viewBox="0 0 100 100">
            <circle class="ring" cx="50" cy="50" r="45" pathLength="100"/>
            <path class="check" d="M30 52 L44 66 L72 37" pathLength="100"/>
        </svg>
        <h2 class="success-payment-text">Order placed!</h2>
        <button class="back-to-home-page-btn">To Home Page</button>
        </div>`;

        content.appendChild(successPaymentContainer);
    }
//    const completeYourOrder = createElement('', 'complete-your-order-');