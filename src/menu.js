import images from './images.js';

export const menuItems = [
    {
        name: 'Cappuccino',
        class : 'cappuccino',
        image: images.cappuccinoImage,
        description: 'A classic Italian coffee drink made with espresso, steamed milk, and a layer of frothy milk foam.',
        price: '€3.50',
        featured: true,
        type: 'coffee',
    }, {
        name: 'Chocolate Swiss Roll Cake',
        class : 'chocolate-swiss-roll-cake',
        image: images.chocolateSwissRollCakeImage,
        description: 'A delicious chocolate Swiss roll cake with a light and airy texture.',
        price: '€4.00',
        featured: true,
        type: 'desserts',
    }, {
        name: 'Chicken Sandwich',
        class : 'chicken-sandwich',
        image: images.chickenSandwichImage,
        description: 'A tasty chicken sandwich with fresh vegetables and mayo.',
        price: '€5.00',
        featured: true,
        type: 'pastries',
    }, {
        name: 'Cold Coffee',
        class : 'cold-coffee',
        image: images.coldCoffeeCupImage,
        description: 'A refreshing cold coffee drink perfect for hot days.',
        price: '€3.00',
        featured: true,
        type: 'coffee',
    }, 
]
/* {
        name: '',
        class : '',
        image: '',
        description: '',
        price: '',
        featured: false,
        type: '',
    }
*/