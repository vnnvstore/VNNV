# VNNV E-commerce Platform

## Overview

VNNV is a modern e-commerce web application built with vanilla HTML, CSS, and JavaScript. The platform features a sophisticated loading experience with animated branding, a responsive sidebar navigation system, and cart functionality. The application is designed for selling products with size selection capabilities and includes location-based services for Algerian regions (Wilayas and Communes). The design emphasizes a premium aesthetic with a dark theme and gold accent colors (#C8A54B).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Vanilla HTML5, CSS3, and JavaScript (no frameworks)
- **Design Pattern**: Single Page Application (SPA) architecture with dynamic content loading
- **Styling Approach**: Custom CSS with gradient backgrounds, animations, and responsive design
- **Loading Strategy**: Preloader interface with 3-second display duration and smooth transitions

### User Interface Components
- **Navigation**: Collapsible sidebar menu with overlay system
- **Product Display**: Modal-based product selection with size variants
- **Cart System**: Dynamic cart management with item counting
- **Search Functionality**: Integrated search interface
- **Location Services**: Algerian Wilaya and Commune selection system

### State Management
- **Local Storage**: Wishlist persistence using browser localStorage
- **Global Variables**: Cart count, product selection, and location data managed through global JavaScript variables
- **Event-Driven Architecture**: DOM event listeners for user interactions and content loading

### Animation and Visual Effects
- **CSS Animations**: Rotating logo animations, fade transitions, and smooth page entrance effects
- **Responsive Design**: Mobile-first approach with viewport meta configuration
- **Visual Hierarchy**: Dark theme with gold accents for premium branding

## External Dependencies

### Assets and Media
- **Logo Assets**: logo.png, title.png for branding
- **Navigation Icons**: menu.png, search.png, cart.png for interface elements
- **Image Hosting**: Local asset management system

### Browser APIs
- **Local Storage API**: For wishlist and user preference persistence
- **DOM Manipulation**: Native JavaScript for dynamic content management
- **CSS3 Features**: Transform animations, gradients, and flexbox layout

### Geographic Data
- **Algerian Location Database**: Embedded Wilaya and Commune mapping for delivery logistics
- **No External APIs**: Self-contained location data structure

Note: The application currently uses a minimal setup with potential for database integration and backend services expansion.