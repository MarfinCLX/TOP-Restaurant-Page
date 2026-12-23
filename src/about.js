import images from './images.js';

export function createElement(tag, className, text) {
    const element = document.createElement(tag);
    
    if (className) element.classList.add(className);

    if (text) element.textContent = text;

    return element
}

export function createInput(type, className, placeholder) {
    const element = document.createElement('input');
    element.type = type;
    element.classList.add(className);
    element.placeholder = placeholder;

    return element
}

export function createImg(src, alt, className) {
    const element = createElement('img');
    element.src = src;
    element.alt = alt;
    element.classList.add(className);

    return element
}

export function renderAboutOurCafePage(content) {
    content.innerHTML = '';

    const aboutOurCafeContainer = createElement('div', 'about-our-cafe-container');

    const aboutOurCafeContent = createElement('div', 'about-our-cafe-content');

    const aboutOurCafeH2 = createElement('h2', 'about-our-cafe-h2', 'About Our Café');

    const aboutOurCafeQuoteContainer  = createElement('div', 'about-our-cafe-quote-container');

    const aboutOurCafeQuoteHigherH1 = createElement('h1', 'about-our-cafe-quote-text-h1', 'A Place Where')
    const aboutOurCafeQuoteLowerH1 = createElement('h1', 'about-our-cafe-quote-text-h1', 'Good Moments Begin');

    const aboutOurCafeDescriptionContainer = createElement('div', 'about-our-cafe-description-container');

    const aboutOurCafeDescription = createElement('p', 'about-our-cafe-description', 'Our café was born from a simple idea: to bring people together over great coffee, delicious food, and a cozy atmosphere');

    const aboutOurCafeBtn = createElement('button', 'about-our-cafe-btn', 'Our Story');

    aboutOurCafeQuoteContainer.append(aboutOurCafeQuoteHigherH1, aboutOurCafeQuoteLowerH1);

    aboutOurCafeDescriptionContainer.appendChild(aboutOurCafeDescription);

    aboutOurCafeContent.append(aboutOurCafeH2, aboutOurCafeQuoteContainer, aboutOurCafeDescriptionContainer, aboutOurCafeBtn);

    aboutOurCafeContainer.appendChild(aboutOurCafeContent);

    content.appendChild(aboutOurCafeContainer);
}

export function renderAboutOurStoryFirstPartPage(content) {
    content.innerHTML = '';

// F_P === First Page
    const aboutOurStoryContainer = createElement('div', 'about-our-story-f_p-container');

    const aboutOurStoryContent = createElement('div', 'about-our-story-f_p-content');

    const aboutOurCafeH1 = createElement('h1', 'about-our-cafe-f_p-h1', 'About Our Café');

    const aboutOurStoryTitleContainer = createElement('div', 'about-our-story-f_p-title-container');

    const aboutOurStoryTitleHigher = createElement('h2', 'about-our-story-f_p-title', 'A Story Of Passion,');
    const aboutOurStoryTitleLower = createElement('h2', 'about-our-story-f_p-title', 'Coffee and Community');

    const aboutOurStoryTextContainer = createElement('div', 'about-our-story-f_p-text-container');

    const aboutOurStoryTextHigherContainer = createElement('div', 'about-our-story_f_p-text-higher-container');

    const aboutOurStoryTextHigherP = createElement('p', 'about-our-story-f_p-text-higher-p', 'Our café was founded in Leiria in 2011, with a simple mission:');
    const aboutOurStoryTextHigherQuote = createElement('em', 'about-our-story-f_p-text-higher-quote', '"to bring people together over great coffee."');

    const aboutOurStoryTextMediumContainer = createElement('div', 'about-our-story_f_p-text-medium-container');

    const aboutOurStoryTextMediumP = createElement('p', 'about-our-story-f_p-text-medium-p', "Since then, we've grown into one of the most beloved cafés in the city,");
    const aboutOurStoryTextMediumP_Bold = createElement('p', 'about-our-story-f_p-text-medium-p', 'recognized as the best in Leiria and one of the top of cafés in Portugal.');

    const aboutOurStoryTextLowerContainer = createElement('div', 'about-our-story_f_p-text-lower-container');

    const aboutOurStoryTextLowerP_1 = createElement('p', 'about-our-story-f_p-text-lower-p', 'With a cozy atmosphere, premium coffee, and a menu full of delicious');
    const aboutOurStoryTextLowerP_2 = createElement('p', 'about-our-story-f_p-text-lower-p', "treats, we've proud to be a place where great moments happen.");

    const aboutOurStoryLowerQuoteH3 = createElement('h3', 'about-our-story-f_p-lower-quote-h3', 'More than a café - a place for you.');

    const aboutOurStoryInfoContainer = createElement('div', 'about-our-story-f_p-info-container');

    const aboutOurStoryInfoLocalRankContainer = createElement('div', 'about-our-story-f_p-local-rank-container');

    // B_R === Branch Leaves 
    const aboutOurStoryLocalRankLeftB_RIcon = createImg( images.leftBranchLeavesIcon, 'Left Branch Leaves Icon', 'about-our-story-f_p-local-rank-branch-leaves');
    const aboutOurStoryLocalRankRightB_RIcon = createImg(images.rightBranchLeavesIcon, 'Right Branch Leaves Icon', 'about-our-story-f_p-local-rank-branch-leaves');

    const aboutOurStoryLocalRankTextContainer = createElement('div', 'about-our-story-f_p-local-rank-text-container');

    const aboutOurStoryLocalRankCupIcon = createImg(images.cupIcon, 'Cup Icon', 'about-our-story-f_p-local-rank-cup-icon');
    const aboutOurStoryLocalRankHigherText = createElement('h2', 'about-our-story-f_p-higher-text', '#1');
    const aboutOurStoryLocalRankLoweText = createElement('p', 'about-our-story-f_p-lower-text', 'Café in Leiria');

    const aboutOurStoryInfoNationalRankContainer = createElement('div', 'about-our-story-f_p-national-rank-container');

    const aboutOurStoryNationalRankLeftB_RIcon = createImg( images.leftBranchLeavesIcon, 'Left Branch Leaves Icon', 'about-our-story-f_p-national-rank-branch-leaves');
    const aboutOurStoryNationalRankRightB_RIcon = createImg(images.rightBranchLeavesIcon, 'Right Branch Leaves Icon', 'about-our-story-f_p-national-rank-branch-leaves');

    const aboutOurStoryNationalRankTextContainer = createElement('div', 'about-our-story-f_p-national-rank-text-container');

    const aboutOurStoryNationalRankStarIcon = createImg(images.starIcon, 'Star Icon', 'about-our-story-f_p-national-rank-star-icon');
    const aboutOurStoryNationalRankHigherText = createElement('h2', 'about-our-story-f_p-higher-text', 'Top 10');
    const aboutOurStoryNationalRankLoweText = createElement('p', 'about-our-story-f_p-lower-text', 'Cafés in Portugal');

    const aboutOurStoryInfoSinceYearContainer = createElement('div', 'about-our-story-f_p-since-year-container');

    const aboutOurStorySinceYearLeftB_RIcon = createImg( images.leftBranchLeavesIcon, 'Left Branch Leaves Icon', 'about-our-story-f_p-since-year-branch-leaves');
    const aboutOurStorySinceYearRightB_RIcon = createImg(images.rightBranchLeavesIcon, 'Right Branch Leaves Icon', 'about-our-story-f_p-since-year-branch-leaves');

    const aboutOurStorySinceYearTextContainer = createElement('div', 'about-our-story-f_p-since-year-text-container');

    const aboutOurStorSinceYearCalendarIcon = createImg(images.calendarIcon, 'Calendar Icon', 'about-our-story-f_p-since-year-calendar-icon');
    const aboutOurStorySinceYearHigherText = createElement('h2', 'about-our-story-f_p-since-year-higher-text', 'Since');
    const aboutOurStorySinceYearLoweText = createElement('p', 'about-our-story-f_p-since-year-lower-text', '2011');

    const moreAboutOurStoryBtnContainer = createElement('div', 'more-of-our-story-f_p-btn-container');

    const moreAboutOurStoryBtn = createElement('button', 'more-of-our-story-f_p-btn', 'More of Our Story');

    aboutOurStoryTitleContainer.append(aboutOurStoryTitleHigher, aboutOurStoryTitleLower);

    aboutOurStoryTextHigherContainer.append(aboutOurStoryTextHigherP, aboutOurStoryTextHigherQuote);

    aboutOurStoryTextMediumContainer.append(aboutOurStoryTextMediumP, aboutOurStoryTextMediumP_Bold);

    aboutOurStoryTextLowerContainer.append(aboutOurStoryTextLowerP_1, aboutOurStoryTextLowerP_2, aboutOurStoryLowerQuoteH3);

    aboutOurStoryLocalRankTextContainer.append(aboutOurStoryLocalRankCupIcon, aboutOurStoryLocalRankHigherText, aboutOurStoryLocalRankLoweText);

    aboutOurStoryInfoLocalRankContainer.append(aboutOurStoryLocalRankLeftB_RIcon, aboutOurStoryLocalRankTextContainer, aboutOurStoryLocalRankRightB_RIcon);

    aboutOurStoryNationalRankTextContainer.append(aboutOurStoryNationalRankStarIcon, aboutOurStoryNationalRankHigherText, aboutOurStoryNationalRankLoweText);

    aboutOurStoryInfoNationalRankContainer.append(aboutOurStoryNationalRankLeftB_RIcon, aboutOurStoryNationalRankTextContainer, aboutOurStoryNationalRankRightB_RIcon);

    aboutOurStorySinceYearTextContainer.append(aboutOurStorSinceYearCalendarIcon, aboutOurStorySinceYearHigherText, aboutOurStorySinceYearLoweText);

    aboutOurStoryInfoSinceYearContainer.append(aboutOurStorySinceYearLeftB_RIcon, aboutOurStorySinceYearTextContainer, aboutOurStorySinceYearRightB_RIcon);

    aboutOurStoryTextContainer.append(aboutOurStoryTextHigherContainer, aboutOurStoryTextMediumContainer, aboutOurStoryTextLowerContainer);

    aboutOurStoryInfoContainer.append( aboutOurStoryInfoLocalRankContainer,  aboutOurStoryInfoNationalRankContainer,  aboutOurStoryInfoSinceYearContainer);

    moreAboutOurStoryBtnContainer.appendChild(moreAboutOurStoryBtn);

    aboutOurStoryContent.append(aboutOurCafeH1, aboutOurStoryTitleContainer, aboutOurStoryTextContainer, aboutOurStoryInfoContainer, moreAboutOurStoryBtnContainer);

    aboutOurStoryContainer.appendChild(aboutOurStoryContent);

    content.appendChild(aboutOurStoryContainer);
}

export function renderAboutOurStorySecondPage(content) {
    content.innerHTML = '';

    //S_P === Second Page
    const AboutOurStoryContainer = createElement('div', 'about-our-story-s_p-container');

    const aboutOurStoryContent = createElement('div', 'about-our-story-s_p-content');

    const aboutOurStoryTitleContainer = createElement('div', 'about-our-story-s_p-title-container');

    const aboutOurStoryTitleContent = createElement('div', 'about-our-story-s_p-title-content');

    const aboutOurStoryTitleHigher = createElement('h1', 'about-our-story-s_p-title-higher', 'Our Story');
    const aboutOurStoryTitleMedium = createElement('h2', 'about-our-story-s_p-title-medium', 'A Journey of Passion and Dedication');

    const aboutOurStoryTitleLowerTextContainer = createElement('div', 'about-our-story-s_p-title-lower-text-container');

    const aboutOurStoryTitleLowerFirstText = createElement('em', 'about-our-story-s_p-title-lower-text', 'From a small café in Leiria to a beloved meeting place, our story is one of passion,');
    const aboutOurStoryTitleLowerSecondText = createElement('em', 'about-our-story-s_p-title-lower-text', 'good coffee, and the people who makes it special.');

    const aboutOurStoryOurJourneyContainer = createElement('div', 'about-our-story-s_p-our-journey-container');

    const aboutOurStoryOurJourneyContent = createElement('div', 'about-our-story-s_p-our-journey-content');

    const aboutOurStoryOurBeginningContainer = createElement('div', 'about-our-story-s_p-our-beginning-container');
    
    const aboutOurStoryOurBeginningDate = createElement('h2', 'about-our-story-s_p-date', '2011');
    const aboutOurStoryOurBeginningTitle = createElement('h3', 'about-our-story-s_p-title', 'Our Beginning');
    const aboutOurStoryOurBeginningHigherText = createElement('p', 'about-our-story-s_p-journey-text', 'Café opened its doors in Leiria, with a simple dream:');
    const aboutOurStoryOurBeginningLowerText = createElement('p', 'about-our-story-s_p-journey-text', 'to bring people together over great coffee.');

    const aboutOurStoryLocalFavoriteContainer  = createElement('div', 'about-our-story-s_p-local-favorite-container');

    const aboutOurStoryLocalFavoriteDate = createElement('h2', 'about-our-story-s_p-date', '2015');
    const aboutOurStoryLocalFavoriteTitle = createElement('h3', 'about-our-story-s_p-title', 'A Local Favorite');
    const aboutOurStoryLocalFavoriteHigherText = createElement('p', 'about-our-story-s_p-journey-text', 'Thanks to our amazing customers, we became');
    const aboutOurStoryLocalFavoriteLowerText = createElement('p', 'about-our-story-s_p-journey-text', `Leiria's #1 cafe, known for our quality and atmosphere.`);

    const aboutOurStoryNationalRecognitionContainer  = createElement('div', 'about-our-story-s_p-national-recognition-container');

    const aboutOurStoryNationalRecognitionDate = createElement('h2', 'about-our-story-s_p-date', '2019');
    const aboutOurStoryNationalRecognitionTitle = createElement('h3', 'about-our-story-s_p-title', 'A National Recognition');
    const aboutOurStoryNationalRecognitionHigherText = createElement('p', 'about-our-story-s_p-journey-text', 'Our café was ranked among the Top 10 cafés in Portugal,');
    const aboutOurStoryNationalRecognitionLowerText = createElement('p', 'about-our-story-s_p-journey-text', `a milestone we're incredibly proud of.`);

    const aboutOurStoryPlaceForEveryoneContainer  = createElement('div', 'about-our-story-s_p-national-recognition-container');

    const aboutOurStoryPlaceForEveryoneDate = createElement('h2', 'about-our-story-s_p-date', '2026');
    const aboutOurStoryPlaceForEveryoneTitle = createElement('h3', 'about-our-story-s_p-title', 'A Place For Everyone');
    const aboutOurStoryPlaceForEveryoneHigherText = createElement('p', 'about-our-story-s_p-journey-text', `More than just a café, we're a place where friends gather,`);
    const aboutOurStoryPlaceForEveryoneLowerText = createElement('p', 'about-our-story-s_p-journey-text', 'ideas are born, and moments last.')

    const bePartOfOurStoryBtnContainer = createElement('div', 'be-part-of-our-story-s_p-btn-container');

    const bePartOfOurStoryBtn = createElement('button', 'be-part-of-our-story-s_p-btn', 'Be Part of Our Story');

    aboutOurStoryTitleLowerTextContainer.append(aboutOurStoryTitleLowerFirstText, aboutOurStoryTitleLowerSecondText)

    aboutOurStoryTitleContent.append(aboutOurStoryTitleHigher, aboutOurStoryTitleMedium, aboutOurStoryTitleLowerTextContainer);

    aboutOurStoryTitleContainer.appendChild(aboutOurStoryTitleContent);

    aboutOurStoryOurBeginningContainer.append(aboutOurStoryOurBeginningDate, aboutOurStoryOurBeginningTitle, aboutOurStoryOurBeginningHigherText, aboutOurStoryOurBeginningLowerText);

    aboutOurStoryNationalRecognitionContainer.append(aboutOurStoryNationalRecognitionDate, aboutOurStoryNationalRecognitionTitle, aboutOurStoryNationalRecognitionHigherText, aboutOurStoryNationalRecognitionLowerText);

    aboutOurStoryLocalFavoriteContainer.append(aboutOurStoryLocalFavoriteDate, aboutOurStoryLocalFavoriteTitle, aboutOurStoryLocalFavoriteHigherText, aboutOurStoryLocalFavoriteLowerText);

    aboutOurStoryPlaceForEveryoneContainer.append(aboutOurStoryPlaceForEveryoneDate, aboutOurStoryPlaceForEveryoneTitle, aboutOurStoryPlaceForEveryoneHigherText, aboutOurStoryPlaceForEveryoneLowerText);

    aboutOurStoryOurJourneyContent.append(aboutOurStoryOurBeginningContainer, aboutOurStoryLocalFavoriteContainer, aboutOurStoryNationalRecognitionContainer, aboutOurStoryPlaceForEveryoneContainer);

    aboutOurStoryOurJourneyContainer.appendChild(aboutOurStoryOurJourneyContent);

    bePartOfOurStoryBtnContainer.append(bePartOfOurStoryBtn);

    aboutOurStoryContent.append(aboutOurStoryTitleContainer, aboutOurStoryOurJourneyContainer, bePartOfOurStoryBtnContainer);

    AboutOurStoryContainer.appendChild(aboutOurStoryContent);

    content.appendChild(AboutOurStoryContainer);
}

export function renderBePartOfOurStoryPage(content) {
    content.innerHTML = '';

    const bePartOfOurStoryContainer = createElement('div', 'be-part-of-our-story-container');

    const bePartOfOurStoryContent = createElement('div', 'be-part-of-our-story-content');

    const bePartOfOurStoryTitleContainer = createElement('div', 'be-part-of-our-story-title-container');

    const bePartOfOurStoryTitle = createElement('h1', 'be-part-of-our-story-title', 'Be Part of Our Story');

    const bePartOfOurStorySubtitle = createElement('h2', 'be-part-of-our-story-subtitle', `Every cup has a story. What's yours?`);

    const bePartOfOurStoryMiniIntroHigher = createElement('p', 'be-part-of-our-story-mini-intro', 'Since 2011, our café has been more than just a place for coffee.');
    const bePartOfOurStoryMiniIntroLower = createElement('p', 'be-part-of-our-story-mini-intro', `It's a place where friendships begin, memories are made, and every guest becomes part of our journey.`);

    const bePartOfOurStoryCardsContainer = createElement('div', 'be-part-of-our-story-cards-container');

    const bePartOfOurStoryOurCoffeeCardContainer = createElement('div', 'be-part-of-our-story-our-coffee-card-container');

    const bePartOfOurStoryOurCoffeeCardImageContainer = createElement('div', 'be-part-of-our-story-our-coffee-card-img-container');

    const bePartOfOurStoryOurCoffeeImage = createImg(images.makingCappuccinoImage_2, 'Making Cappucino Image', 'be-part-of-our-story-our-coffee-img');

    const bePartOfOurStoryOurCoffeeSvgContainer = createElement('div', 'be-part-of-our-story-our-coffee-svg-container');

    const bePartOfOurStoryOurCoffeeSvg = createImg(images.coffeeCupIcon, 'Our Coffee SVG', 'be-part-of-our-story-our-coffee-svg');

    const bePartOfOurStoryOurCoffeeTextContainer = createElement('div', 'be-part-of-our-story-our-coffee-text-container');

    const bePartOfOurStoryOurCoffeeTextHigher = createElement('p', 'be-part-of-our-story-card-text-higher', 'Our Coffee');
    const bePartOfOurStoryOurCoffeeTextLower = createElement('p', 'be-part-of-our-story-card-text-lower', 'Every cup is made with passion.');

    const bePartOfOurStoryOurPeopleCardContainer = createElement('div', 'be-part-of-our-story-our-people-card-container');

    const bePartOfOurStoryOurPeopleImageContainer = createElement('div', 'be-part-of-our-story-our-people-img-container');

    const bePartOfOurStoryOurPeopleImage = createImg(images.peoplesInOurCafe, 'Our People', 'be-part-of-our-story-our-people-img');

    const bePartOfOurStoryOurPeopleSvgContainer = createElement('div', 'be-part-of-our-story-our-people-svg-container');

    const bePartOfOurStoryOurPeopleSvg = createImg(images.peopleComunityIcon, 'People Comunity SVG', 'be-part-of-our-story-our-people-svg');

    const bePartOfOurStoryOurPeopleTextContainer = createElement('div', 'be-part-of-our-story-our-people-text-container');

    const bePartOfOurStoryOurPeopleTextHigher = createElement('p', 'be-part-of-our-story-card-text-higher', 'Our People');
    const bePartOfOurStoryOurPeopleTextLower = createElement('p', 'be-part-of-our-story-card-text-lower', 'The heart of everything we do.');

    const bePartOfOurStoryOurMomentsCardContainer = createElement('div', 'be-part-of-our-story-our-moments-card-container');

    const bePartOfOurStoryOurMomentsImageContainer = createElement('div', 'be-part-of-our-story-our-moments-img-container');

    const bePartOfOurStoryOurMomentsImage = createImg(images.ourMoments, 'Our Moments', 'be-part-of-our-story-our-moments-img');

    const bePartOfOurStoryOurMomentsSvgContainer = createElement('div', 'be-part-of-our-story-our-moments-svg-container');

    const bePartOfOurStoryOurMomentsSvg = createImg(images.starWithoutBgIcon, 'Our Moments SVG', 'be-part-of-our-story-our-moments-svg');

    const bePartOfOurStoryOurMomentsTextContainer = createElement('div', 'be-part-of-our-story-our-moments-text-container');

    const bePartOfOurStoryOurMomentsTextHigher = createElement('p', 'be-part-of-our-story-card-text-higher', 'Our Moments');
    const bePartOfOurStoryOurMomentsTextLower = createElement('p', 'be-part-of-our-story-card-text-lower', 'Little moments, lasting memories.');

    const yourStoryStartsHereContainer = createElement('div', 'your-story-starts-here-container');

    const yourStoryStartsHereLeftText = createElement('p', 'your-story-starts-here-left-text', 'More than a café.');

    const yourStoryStartsHereMediumTextContainer = createElement('div', 'your-story-starts-here-medium-text-container');
    
    const yourStoryStartsHereMediumTextTitle = createElement('h1', 'your-story-starts-here-medium-text-title', 'Your Story Starts Here.');

    const yourStoryStartsHereMediumTextSubtitle = createElement('h2', 'your-story-starts-here-medium-text-subtitle', 'Come visit us and become part of our journey.');

    const yourStoryStartsHereMediumTextBtn = createElement('button', 'your-story-starts-here-medium-text-btn', 'Visit Our Café');

    const yourStoryStartsHereMediumTextSignature = createElement('p', 'your-story-starts-here-medium-text-signature', 'Leiria, Portugal • Since 2011');

    const yourStoryStartsHereCoffeeCupSvg = createImg(images.coffeeCupWithoutBgIcon, 'Coffee Cup SVG', 'your-story-starts-here-coffee-cup-svg');

    bePartOfOurStoryTitleContainer.append(bePartOfOurStoryTitle, bePartOfOurStorySubtitle, bePartOfOurStoryMiniIntroHigher, bePartOfOurStoryMiniIntroLower);

    bePartOfOurStoryOurCoffeeCardImageContainer.appendChild(bePartOfOurStoryOurCoffeeImage);

    bePartOfOurStoryOurCoffeeSvgContainer.appendChild(bePartOfOurStoryOurCoffeeSvg);

    bePartOfOurStoryOurCoffeeTextContainer.append(bePartOfOurStoryOurCoffeeTextHigher, bePartOfOurStoryOurCoffeeTextLower);

    bePartOfOurStoryOurCoffeeCardContainer.append(bePartOfOurStoryOurCoffeeCardImageContainer, bePartOfOurStoryOurCoffeeSvgContainer, bePartOfOurStoryOurCoffeeTextContainer);

    bePartOfOurStoryOurPeopleImageContainer.appendChild(bePartOfOurStoryOurPeopleImage);

    bePartOfOurStoryOurPeopleSvgContainer.appendChild(bePartOfOurStoryOurPeopleSvg);

    bePartOfOurStoryOurPeopleTextContainer.append(bePartOfOurStoryOurPeopleTextHigher, bePartOfOurStoryOurPeopleTextLower);

    bePartOfOurStoryOurPeopleCardContainer.append(bePartOfOurStoryOurPeopleImageContainer,  bePartOfOurStoryOurPeopleSvgContainer, bePartOfOurStoryOurPeopleTextContainer);

    bePartOfOurStoryOurMomentsImageContainer.appendChild(bePartOfOurStoryOurMomentsImage);

    bePartOfOurStoryOurMomentsSvgContainer.appendChild(bePartOfOurStoryOurMomentsSvg);

    bePartOfOurStoryOurMomentsTextContainer.append(bePartOfOurStoryOurMomentsTextHigher, bePartOfOurStoryOurMomentsTextLower);

    bePartOfOurStoryOurMomentsCardContainer.append(bePartOfOurStoryOurMomentsImageContainer,  bePartOfOurStoryOurMomentsSvgContainer, bePartOfOurStoryOurMomentsTextContainer);

    bePartOfOurStoryCardsContainer.append(bePartOfOurStoryOurCoffeeCardContainer, bePartOfOurStoryOurPeopleCardContainer, bePartOfOurStoryOurMomentsCardContainer);

    yourStoryStartsHereMediumTextContainer.append(yourStoryStartsHereMediumTextTitle, yourStoryStartsHereMediumTextSubtitle, yourStoryStartsHereMediumTextBtn, yourStoryStartsHereMediumTextSignature);

    yourStoryStartsHereContainer.append(yourStoryStartsHereLeftText, yourStoryStartsHereMediumTextContainer, yourStoryStartsHereCoffeeCupSvg);

    bePartOfOurStoryContent.append(bePartOfOurStoryTitleContainer, bePartOfOurStoryCardsContainer, yourStoryStartsHereContainer);

    bePartOfOurStoryContainer.appendChild(bePartOfOurStoryContent);

    content.appendChild(bePartOfOurStoryContainer);
}