# Overview

SwiftKhi Delivery is a static website for a dropshipping delivery service company operating in Karachi, Pakistan. The website serves as a marketing and informational platform showcasing the company's services, pricing, and contact information. It's designed to attract potential customers and provide them with comprehensive information about delivery services, including same-day delivery, COD services, and competitive pricing structures.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture  

## Frontend Architecture
The website follows a traditional multi-page static HTML architecture with the following design decisions:

- **Static HTML Pages**: Five main pages (index, services, pricing, about, contact) provide clear navigation and content separation
- **Bootstrap 5 Framework**: Chosen for rapid development, responsive design, and consistent UI components across all pages
- **Custom CSS Variables**: Implements a design system with predefined color schemes and consistent styling variables for maintainability
- **Mobile-First Responsive Design**: Uses Bootstrap's grid system and viewport meta tags to ensure optimal viewing across devices

## JavaScript Functionality
The main.js file implements several interactive features:

- **Dynamic Pricing Calculator**: Calculates delivery costs based on service type, delivery count, and COD amounts with volume discount logic
- **Smooth Navigation**: Includes scroll-based navbar styling and smooth scrolling between sections
- **Form Handling**: Manages contact forms and quote requests
- **Animation System**: Implements stats counters and scroll-triggered animations for enhanced user experience

## Content Management
- **Static Content Structure**: All content is hardcoded in HTML for simplicity and fast loading
- **SEO Optimization**: Each page includes proper meta descriptions, keywords, and structured markup
- **Asset Management**: Logo, images, and icons are organized in an assets directory

# External Dependencies

## Frontend Libraries
- **Bootstrap 5.3.0**: CSS framework for responsive design and UI components
- **Font Awesome 6.4.0**: Icon library for visual elements and user interface enhancements
- **Google Fonts (Inter)**: Typography system for consistent and modern text styling

## CDN Services
All external dependencies are loaded via CDN for faster loading times and reduced server overhead:
- Bootstrap CSS and JavaScript from jsDelivr CDN
- Font Awesome icons from Cloudflare CDN
- No additional JavaScript frameworks or libraries beyond vanilla JavaScript

## Contact Integration
The website is designed to handle contact forms and quote requests, though the backend processing would need to be implemented separately. Contact information includes phone number (02153830435) and physical address in Karachi.