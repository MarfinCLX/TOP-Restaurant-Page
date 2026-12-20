☕ Café – Coffee & More

A multi-section website for a fictional café, built as part of the Restaurant Page project from [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum.

The course asks for a simple page whose content changes when you click tab-like buttons. I took that idea further and built a complete, polished café website: every "tab" is a full section with its own layout, imagery and interactive details, all rendered dynamically with JavaScript modules and bundled with Webpack.

🔗 Live demo: https://marfinclx.github.io/top-restaurant-page/
📦 Repository: https://github.com/marfinclx/top-restaurant-page

✨ Features

- Single-page navigation: switch between sections without reloading the page; each section is rendered by its own JavaScript module
- Full café landing design: top info bar with working hours and social links, navigation, hero banner and call-to-action buttons
- Reusable components: cards, buttons and section headers share consistent styles
- Interactive details: hover and active (pressed) states on buttons, cards and links, with smooth transitions
- Design tokens: colors and typography are controlled with CSS custom properties (--btn-primary, --text-light, ...), so the theme can be changed in one place
- Optimized assets: WebP/JPG photos and lightweight SVG icons, all handled by Webpack

🧭 Sections

| Section | Description |
| --- | --- |
| Home | Hero banner, "Why Choose Us" cards, menu highlights with prices, "Visit Us Today" photo block, newsletter signup and footer |
| About | The story of the café and its values |
| Menu | Full menu of drinks, pastries and meals |
| Gallery | Photos of the café, drinks and atmosphere |
| Blog | News, tips and stories from the café |
| Contact | Address, opening hours and ways to get in touch |

🛠 Built with

- HTML5, with a template.html processed by HtmlWebpackPlugin
- CSS3
  - Flexbox and Grid layouts
  - Custom properties (CSS variables)
  - Pseudo-classes such as :hover, :active and :last-of-type
  - Pseudo-elements such as ::before and ::after
  - Transitions and transforms
- JavaScript (ES modules)
- Webpack 5 (https://webpack.js.org/) with webpack-dev-server forq development and production builds
- WebP / JPG images and SVG icons

📁 Project structure

top-restaurant-page/
├── dist/                 production build (generated)
├── src/
│   ├── images/
│   │   ├── jpg/
│   │   ├── webp/
│   │   └── svg/         icons (social networks, coffee beans, ...)
│   ├── index.js         entry point and navigation between sections
│   ├── home.js          Home section
│   ├── about.js         About section
│   ├── menu-page.js     Menu section
│   ├── menu.js           menu data and components
│   ├── images.js         image imports
│   ├── template.html     HTML template
│   └── style.css         all styles
├── webpack.config.jsq
├── package.json
└── README.md
🚀 Getting started

Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended) and npm

Installation

clone the repository
git clone https://github.com/[your-username]/top-restaurant-page.git

go to the project folder
cd top-restaurant-page

Install dependencies
npm install
Run locally

npm start
The dev server runs at [http://localhost:8080](http://localhost:8080).

Build for production

npm run build
The bundled site will appear in the dist/ folder.

> Script names may differ; check the scripts section of package.json.

🌍 Deployment

The site is hosted on GitHub Pages from the dist folder. After building, the folder can be published to the gh-pages branch:

git subtree push --prefix dist origin gh-pages
🔮 Possible improvements

- Full responsive layout for mobile devices
- Working newsletter and contact forms
- Menu filtering by category
- Light/dark theme switch

🙏 Credits

- Project idea: The Odin Project (https://www.theodinproject.com/)
- Photos && Backgrounds: Chat GPT, Pinterest
- Icons: SVG REPO

Made by MarfinCLX