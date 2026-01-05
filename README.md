# Fly Social Website

AI-Powered Google Business Profile Management via WhatsApp

## Overview

Fly Social is a service that helps businesses manage their Google Business Profile through WhatsApp. The platform uses AI to automatically respond to reviews, protect business listings, and provide weekly insights.

## Features

### Core Functionality
- **Review Auto-Response** - AI-crafted personalized responses to customer reviews
- **Negative Review Alerts** - Priority notifications for 1-2 star reviews with recovery responses
- **Profile Protection** - 24/7 monitoring for unauthorized changes to business listings
- **Weekly Insights** - Automated review summaries with rating trends and sentiment analysis
- **Review Generator** - Custom QR codes and shareable links to collect more 5-star reviews

### Website Sections
1. **Hero** - Image slideshow with call-to-action
2. **Trusted By** - Scrolling logo carousel of clients
3. **Stats** - Key metrics (Google Partner, locations managed, reviews responded, uptime)
4. **See It In Action** - Feature demos with alternating layout and videos
5. **How It Works** - 3-step process explanation
6. **Pricing** - USD/INR toggle with three tiers (Starter, Growth, Enterprise)
7. **Testimonials** - Customer reviews
8. **FAQ** - Accordion-style frequently asked questions
9. **CTA** - Final call-to-action section
10. **Footer** - Links and contact information

## Project Structure

```
fly-social-ORM/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # JavaScript functionality
├── assets/
│   ├── images/         # Images and client logos
│   │   ├── 9.png       # Hero slideshow image 1
│   │   ├── 10.png      # Hero slideshow image 2
│   │   ├── 11.png      # Hero slideshow image 3
│   │   ├── 12.png      # Hero slideshow image 4
│   │   └── c-*.png     # Client logos
│   └── Videos/         # Feature demo videos
│       ├── New Review Responder.mp4
│       ├── Negative review alert (3).mp4
│       ├── Profile Protection ALert.mp4
│       ├── weekly insight.mp4
│       └── review generator.mp4
└── README.md           # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **JavaScript** - Vanilla JS for interactivity
- **Fonts** - Google Fonts (Inter, DM Sans, Poppins, Playfair Display)

## Key CSS Features

### Animations
- `fadeInUp` - Entrance animation for elements
- `floatBubble` - Subtle background decoration movement
- `expandLine` - Animated underline for section titles
- `shimmer` - Gradient text shimmer effect
- `pulse` - Icon pulsing animation
- `gradientRotate` - Animated gradient borders
- `scroll` - Infinite logo carousel

### Interactive Elements
- Scroll-triggered reveal animations using Intersection Observer
- Currency toggle (USD/INR) for pricing
- FAQ accordion with smooth expand/collapse
- Hover effects on cards, buttons, and videos
- Header transparency change on scroll

## JavaScript Features

### Hero Slideshow
- Automatic image rotation every 4 seconds
- Smooth fade transitions
- Infinite loop

### Scroll Animations
- Elements animate in when scrolled into view
- Staggered delays for list items
- Counter animation for statistics

### Currency Toggle
- Switches between USD and INR pricing
- Updates both prices and plan descriptions

### FAQ Accordion
- Click to expand/collapse answers
- Smooth height transitions
- Icon rotation animation

## Pricing Tiers

| Plan | USD | INR | Locations |
|------|-----|-----|-----------|
| Starter | $29/mo | Rs. 999/mo | 1 location |
| Growth | $79/mo | Rs. 2,499/mo | Up to 5 locations |
| Enterprise | Custom | Custom | Unlimited |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Getting Started

1. Clone or download the repository
2. Open `index.html` in a web browser
3. No build process required - static HTML/CSS/JS

## Customization

### Colors
Primary colors defined in CSS:
- Green (WhatsApp): `#25D366`
- Purple (Brand): `#6a2ab8`
- Dark text: `#1a1a1a`
- Gray text: `#4a4a4a`, `#6b7280`

### Fonts
Change fonts by updating the Google Fonts import in `index.html` and the `font-family` declarations in `style.css`.

### Content
- Update text directly in `index.html`
- Replace images in `assets/images/`
- Replace videos in `assets/Videos/`

## Performance Notes

- Videos are set to `muted` and `playsinline` for mobile compatibility
- Images should be optimized for web
- CSS animations use `transform` and `opacity` for GPU acceleration
- Intersection Observer used for efficient scroll detection

## License

All rights reserved.
