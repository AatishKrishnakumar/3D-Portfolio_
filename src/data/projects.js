/**
 * Portfolio projects data with real screenshots and repository/live links.
 * Featured project: Mobile Store.
 * Screenshots live in public/images/projects/.
 */
export const PROJECTS_DATA = [
  {
    id: 'mobile-store',
    title: 'Mobile Store',
    shortDescription:
      'A React.js storefront for browsing and managing mobile devices with full CRUD operations, Axios API integration, and Tailwind CSS styling.',
    overview:
      'Mobile Store is a product management web application built with React.js and Tailwind CSS. It features a smartphone search hero, dashboard metrics tracking total mobiles and brands, a Favorites view, and API-backed CRUD operations using Axios.',
    problemOutcome:
      'Simplified inventory and catalog management by combining search, dashboard counts, and real-time API-driven CRUD actions in one responsive app.',
    techStack: ['React.js', 'Axios', 'REST API', 'Tailwind CSS', 'JavaScript'],
    features: [
      'Complete CRUD workflow for adding, viewing, editing, and deleting mobile listings',
      'Smartphone search by brand or model with dedicated Mobiles and Favorites views',
      'Dashboard overview displaying live counts for total mobiles and total brands',
      'Asynchronous API integration via Axios styled with responsive Tailwind CSS',
    ],
    image: '/images/projects/mobile-store.jpg',
    imageAlt: 'Screenshot of the Mobile Store dashboard showing smartphone search and brand totals',
    githubUrl: 'https://github.com/AatishKrishnakumar/miniProject_tailwindcss.git',
    liveUrl: 'https://mini-project-tailwindcss-git-main-loq5.vercel.app/',
    featured: true,
    accent: '#22d3ee',
    category: 'Full CRUD & API App',
  },
  {
    id: 'christmas-animated-website',
    title: 'Christmas Animated Website',
    shortDescription:
      'A festive, interactive web experience ("Christmas Magic") featuring animated Santa sleigh visuals, a toggleable snowfall effect, countdown, and wishes sections.',
    overview:
      'Christmas Animated Website explores expressive frontend motion using React and custom CSS animations. It includes themed navigation across About, Story, Countdown, and Wishes sections alongside an interactive Snow ON/OFF toggle.',
    problemOutcome:
      'Created an engaging seasonal web experience demonstrating creative CSS animations, interactive controls, and cohesive visual storytelling.',
    techStack: ['React.js', 'CSS Animations', 'JavaScript', 'Interactive UI'],
    features: [
      'Interactive snowfall toggle ("Snow ON") enhancing the festive scene',
      'Animated hero featuring themed typography, Santa sleigh illustration, and glowing accents',
      'Dedicated Home, About, Story, Countdown, and Wishes sections',
      'Responsive composition designed for desktop and mobile viewing',
    ],
    image: '/images/projects/christmas-animated.jpg',
    imageAlt: 'Screenshot of the Christmas Magic animated website featuring Santa sleigh and Snow toggle',
    githubUrl: 'https://github.com/AatishKrishnakumar/christmas_animation',
    liveUrl: 'https://christmasanimation.vercel.app/',
    featured: false,
    accent: '#818cf8',
    category: 'Interactive UI & Motion',
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    shortDescription:
      'An interactive browser game built with vanilla JavaScript DOM manipulation, featuring live Computer vs You scoring, randomized moves, and instant win/draw feedback.',
    overview:
      'Rock Paper Scissors is a classic browser game powered by HTML, CSS, and vanilla JavaScript DOM manipulation. Selecting rock, paper, or scissors dynamically updates both player choice images, generates a random computer move, evaluates the winner, and increments the scoreboard in real time.',
    problemOutcome:
      'Turned core DOM manipulation and game logic into a responsive, instant-feedback game playable smoothly on both desktop and mobile screens.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation'],
    features: [
      'Real-time DOM updates swapping player and computer hand visuals on each turn',
      'Randomized computer opponent selection using Math.random()',
      'Live win, loss, and draw detection with automatic score tracking for both players',
      'Responsive Flexbox card layout with hover zoom transitions and mobile breakpoint',
    ],
    image: '/images/projects/rock-paper-scissors.png',
    imageAlt: 'Screenshot of the Rock Paper Scissors game showing Computer vs You score cards',
    githubUrl: '#',
    liveUrl: '#',
    featured: false,
    accent: '#f59e0b',
    category: 'JavaScript DOM Game',
  },
  {
    id: 'quickbite',
    title: 'QuickBite',
    shortDescription:
      'A food delivery landing page structured with search, restaurant/dish discovery, and browsable meal categories including Pizza, Burgers, Asian, Desserts, Healthy, and Drinks.',
    overview:
      'QuickBite is a clean food delivery landing page built with HTML and CSS. It organizes navigation (Home, Restaurants, Offers, About, Contact, Login), a prominent search bar hero, featured food photography, and category cards into a consistent layout.',
    problemOutcome:
      'Delivered an intuitive food discovery layout that makes browsing meal categories and offers straightforward across devices.',
    techStack: ['HTML', 'CSS', 'Responsive UI'],
    features: [
      'Hero search bar for finding restaurants or dishes quickly',
      'Structured Explore Categories cards (Pizza, Burgers, Asian, Desserts, Healthy, Drinks)',
      'Clean top navigation with Home, Restaurants, Offers, About, Contact, and Login',
      'Consistent CSS layout styling and balanced visual spacing',
    ],
    image: '/images/projects/quickbite.jpg',
    imageAlt: 'Screenshot of the QuickBite food delivery website landing page',
    githubUrl: 'https://github.com/AatishKrishnakumar/food_delivery_html_css.git',
    liveUrl: '#',
    featured: false,
    accent: '#3b82f6',
    category: 'Web Application',
  },
  {
    id: 'furniture-website',
    title: 'Furniture Website',
    shortDescription:
      'A multi-page furniture showcase website inspired by IKEA, built with HTML and CSS to organize product categories, promotional banners, and navigation cleanly.',
    overview:
      'The Furniture Website is a multi-page frontend project using HTML and CSS. It presents furniture imagery, brand navigation (Home, About, Contact), descriptive copy, and promotional hero banners inside a structured, easy-to-browse layout.',
    problemOutcome:
      'Showcased home furniture collections effectively by structuring images, categories, and multi-page navigation into a cohesive website layout.',
    techStack: ['HTML', 'CSS', 'Multi-page Layout'],
    features: [
      'Multi-page structure with Home, About, and Contact navigation',
      'Promotional hero banner showcasing featured furniture collections',
      'Organized imagery and concise category descriptions for sofas, chairs, beds, and more',
      'Clean HTML/CSS structuring and content hierarchy',
    ],
    image: '/images/projects/furniture-website.jpg',
    imageAlt: 'Screenshot of the multi-page IKEA-inspired Furniture Website',
    githubUrl: 'https://github.com/AatishKrishnakumar/furniture_html_css',
    liveUrl: '#',
    featured: false,
    accent: '#38bdf8',
    category: 'Responsive Frontend',
  },
]
