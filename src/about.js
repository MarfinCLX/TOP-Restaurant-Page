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

    const aboutOurStoryTextMediumP = createElement('p', 'about-our-story-f_p-text-medium-p', "Since then, we've grown into one of the most belovew cafés in the city,");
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

    const aboutOurStoryTitleHigher = createElement('h1', 'about-our-story-s_p-title-higher', 'Our Story');
    const aboutOurStoryTitleMedium = createElement('h2', 'about-our-story-s_p-title-medium', 'A Journey of Passion and Dedication');

    const aboutOurStoryTitleLowerTextContainer = createElement('div', 'about-our-story-s_p-title-lower-text-container');

    const aboutOurStoryTitleLowerFirstText = createElement('p', 'about-our-story-s_p-title-lower-text', 'From a small café in Leiria to a beloved meeting place, our story is one of passion,');
    const aboutOurStoryTitleLowerSecondText = createElement('p', 'about-our-story-s_p-title-lower-text', 'good coffee, and the people who makes it special.');

    const aboutOurStoryOurJourneyContainer = createElement('div', 'about-our-story-s_p-our-journey-container');

    const aboutOurStoryOurJourneyContent = createElement('div', 'about-our-story-s_p-our-journey-content');

    const aboutOurStoryOurBeginningContainer = createElement('div', 'about-our-story-s_p-our-beginning-container');
    
    const aboutOurStoryOurBeginningContent  = createElement('div', 'about-our-story-s_p-our-beginning-content');

    const aboutOurStoryOurBeginningDate = createElement('h2', 'about-our-story-s_p-date', '2011');
    const aboutOurStoryOurBeginningTitle = createElement('h3', 'about-our-story-s_p-title', 'Our Beginning');
    const aboutOurStoryOurBeginningHigherText = createElement('p', 'about-our-story-s_p-journey-text', 'Café opened its doors in Leiria, with a simple dream:');
    const aboutOurStoryOurBeginningLowerText = createElement('p', 'about-our-story-s_p-journey-text', 'to bting people together over great coffee.');

    const aboutOurStoryLocalFavoriteContainer  = createElement('div', 'about-our-story-s_p-local-favorite-container');

    const aboutOurStoryLocalFavoriteContent  = createElement('div', 'about-our-story-s_p-local-favorite-content');

    const aboutOurStoryLocalFavoriteDate = createElement('h2', 'about-our-story-s_p-date', '2015');
    const aboutOurStoryLocalFavoriteTitle = createElement('h3', 'about-our-story-s_p-title', 'A Local Favorite');
    const aboutOurStoryLocalFavoriteHigherText = createElement('p', 'about-our-story-s_p-journey-text', 'Thanks to our amazing customers, we became');
    const aboutOurStoryLocalFavoriteLowerText = createElement('p', 'about-our-story-s_p-journey-text', `Leiria's #1 cafe, known for our quality and atmosphere.`);

    const aboutOurStoryNationalRecognitionContainer  = createElement('div', 'about-our-story-s_p-national-recognition-container');

    const aboutOurStoryNationalRecognitionContent  = createElement('div', 'about-our-story-s_p-national-recognition-content');

    const aboutOurStoryNationalRecognitionDate = createElement('h2', 'about-our-story-s_p-date', '2019');
    const aboutOurStoryNationalRecognitionTitle = createElement('h3', 'about-our-story-s_p-title', 'A National Recognition');
    const aboutOurStoryNationalRecognitionHigherText = createElement('p', 'about-our-story-s_p-journey-text', 'Our café was ranked among the Top 10 cafés in Portugal,');
    const aboutOurStoryNationalRecognitionLowerText = createElement('p', 'about-our-story-s_p-journey-text', `a milestone we're incredibly proud of.`);

    const aboutOurStoryPlaceForEveryoneContainer  = createElement('div', 'about-our-story-s_p-national-recognition-container');

    const aboutOurStoryPlaceForEveryoneContent  = createElement('div', 'about-our-story-s_p-national-recognition-content');

    const aboutOurStoryPlaceForEveryoneDate = createElement('h2', 'about-our-story-s_p-date', '2026');
    const aboutOurStoryPlaceForEveryoneTitle = createElement('h3', 'about-our-story-s_p-title', 'A Place For Everyone');
    const aboutOurStoryPlaceForEveryoneHigherText = createElement('p', 'about-our-story-s_p-journey-text', `More than just a café, we're a place where friends gather,`);
    const aboutOurStoryPlaceForEveryoneLowerText = createElement('p', 'about-our-story-s_p-journey-text', 'ideas are born, and moments last.')

    const bePartOfOurStoryBtnContainer = createElement('div', 'be-part-of-our-story-s_p-btn-container');

    const bePartOfOurStoryBtn = createElement('button', 'be-part-of-our-story-s_p-btn', 'Be Part of Our Story');

    aboutOurStoryTitleLowerTextContainer.append(aboutOurStoryTitleLowerFirstText, aboutOurStoryTitleLowerSecondText)

    aboutOurStoryTitleContainer.append(aboutOurStoryTitleHigher, aboutOurStoryTitleMedium, aboutOurStoryTitleLowerTextContainer);

    aboutOurStoryOurBeginningContent.append(aboutOurStoryOurBeginningDate, aboutOurStoryOurBeginningTitle, aboutOurStoryOurBeginningHigherText, aboutOurStoryOurBeginningLowerText);

    aboutOurStoryNationalRecognitionContent.append(aboutOurStoryNationalRecognitionDate, aboutOurStoryNationalRecognitionTitle, aboutOurStoryNationalRecognitionHigherText, aboutOurStoryNationalRecognitionLowerText);

    aboutOurStoryLocalFavoriteContent.append(aboutOurStoryLocalFavoriteDate, aboutOurStoryLocalFavoriteTitle, aboutOurStoryLocalFavoriteHigherText, aboutOurStoryLocalFavoriteLowerText);

    aboutOurStoryPlaceForEveryoneContent.append(aboutOurStoryPlaceForEveryoneDate, aboutOurStoryPlaceForEveryoneTitle, aboutOurStoryPlaceForEveryoneHigherText, aboutOurStoryPlaceForEveryoneLowerText);

    aboutOurStoryOurBeginningContainer.appendChild(aboutOurStoryOurBeginningContent);

    aboutOurStoryNationalRecognitionContainer.appendChild(aboutOurStoryNationalRecognitionContent);

    aboutOurStoryLocalFavoriteContainer.appendChild(aboutOurStoryLocalFavoriteContent);

    aboutOurStoryPlaceForEveryoneContainer.appendChild(aboutOurStoryPlaceForEveryoneContent);

    aboutOurStoryOurJourneyContent.append(aboutOurStoryOurBeginningContainer, aboutOurStoryNationalRecognitionContainer, aboutOurStoryLocalFavoriteContainer, aboutOurStoryPlaceForEveryoneContainer);

    aboutOurStoryOurJourneyContainer.appendChild(aboutOurStoryOurJourneyContent);

    bePartOfOurStoryBtnContainer.append(bePartOfOurStoryBtn);

    aboutOurStoryContent.append(aboutOurStoryTitleContainer, aboutOurStoryOurJourneyContainer, bePartOfOurStoryBtnContainer);

    AboutOurStoryContainer.appendChild(aboutOurStoryContent);

    content.appendChild(AboutOurStoryContainer);
}