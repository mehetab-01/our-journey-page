# Our Journey - React + Tailwind CSS

A beautiful scroll-animated storytelling website built with React, Tailwind CSS, and GSAP.

## Features

- 🎨 **Modern Design**: Clean, elegant interface with smooth animations
- 📱 **Responsive**: Mobile-first design with Tailwind CSS
- ⚡ **Smooth Scrolling**: Lenis smooth scroll integration
- 🎬 **Advanced Animations**: GSAP-powered scroll-triggered animations
- 🔧 **React Components**: Modular, reusable component architecture

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

   ```bash
   cd react-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
react-app/
├── public/
│   ├── assets/          # Images and static assets
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.jsx   # Navigation bar component
│   │   ├── Hero.jsx        # Hero section component
│   │   ├── Card.jsx        # Animated card component
│   │   ├── StickySection.jsx # Main scroll animation section
│   │   └── Outro.jsx       # Outro section component
│   ├── App.js             # Main app component
│   ├── index.js           # React entry point
│   └── index.css          # Tailwind CSS imports and custom styles
├── package.json
├── tailwind.config.js     # Tailwind configuration
└── postcss.config.js      # PostCSS configuration
```

## Components

### Navigation

- Fixed navigation bar with logo and menu items
- Responsive design for mobile devices

### Hero

- Full-screen hero section with background image
- Clean, minimal design

### StickySection

- Complex scroll-triggered animations
- Horizontal text scrolling
- Staggered card animations with 3D transforms
- Custom animation paths for each card

### Card

- Reusable card component with image and content
- Smooth opacity and transform animations
- Forward ref support for GSAP animations

### Outro

- Simple outro section with placeholder content

## Technologies Used

- **React 18**: Modern React with hooks
- **Tailwind CSS 3**: Utility-first CSS framework
- **GSAP 3.12**: Professional animation library
- **Lenis**: Smooth scroll library
- **PostCSS**: CSS processing tool

## Customization

### Colors

The project uses a custom color palette defined in `tailwind.config.js`:

- `cream`: #ded8c8 (warm beige)
- Black and white for contrast

### Typography

- Primary font: Libre Baskerville (fallback to Apple Garamond Light)
- Custom letter spacing variants
- Responsive font sizes using viewport units

### Animations

Animation parameters can be customized in `StickySection.jsx`:

- Transform arrays for card movements
- Timing delays between cards
- Scroll trigger points

## Scripts

- `npm start`: Runs the app in development mode
- `npm run build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm run eject`: Ejects from Create React App (irreversible)

## Browser Support

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge

## Performance Considerations

- Uses `will-change` CSS property for optimized animations
- GSAP's optimized animation engine
- Efficient DOM queries with useRef hooks
- Lenis for smooth, performant scrolling

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is open source and available under the MIT License.
