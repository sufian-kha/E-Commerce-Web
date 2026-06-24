# TrueCart Project Documentation

## Overview

TrueCart is a modern, responsive e-commerce web application designed for selling lifestyle products, electronics, and fashion items. This project demonstrates a complete user flow from browsing to checkout.

## Features

### 1. User Interface

- **Premium Design**: Modern, clean aesthetics using Inter font and vibrant colors.
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices.
- **Dynamic Hero Section**: Engaging banner showcasing a lifestyle product mix.

### 2. Product Catalog

- **Categories**: Electronics, Fashion, Sports, Home, Beauty, Books.
- **Dynamic Rendering**: 50 products generated programmatically with random prices/ratings.
- **Sorting & Filtering**: Filter by category or sort by Price/Rating.
- **Search**: Real-time search functionality.
- **Stock Management**: Inventory tracking (set to 50 items per product).

### 3. Shopping Cart

- **Add to Cart**: Users can add items to their cart.
- **Real-time Updates**: Cart availability check against stock.
- **Persistent Storage**: Cart contents saved in LocalStorage.

### 4. User Authentication (Mock)

- **Simpler Login**: No real credentials required. Enter any username/email to "login".
- **Session Management**: Simulates a logged-in state using stored tokens.

### 5. Checkout Process

- **Credit Card Validation**: Simulates payment processing with card number validation.
- **Order Summary**: detailed breakdown of items and total cost in PKR.

## File Structure

- `index.html`: Main landing page with products and navigation.
- `login.html`: User authentication page.
- `checkout.html`: Secure payment and order finalization page.
- `style.css`: Custom styling and animations.
- `script.js`: Core application logic (Data, Events, Storage).
- `hero-banner.png`: Main visual asset.

## Setup & Running

1. Open the folder in VS Code or any editor.
2. Double-click `index.html` to open it in your web browser.
3. No server or database required (runs entirely in the browser).

## Customization

- **Products**: Edit the `baseProducts` array in `script.js` to add specific items.
- **Styles**: Modify `style.css` for theme changes.
- **Content**: Update HTML files for text changes.

---

© 2025 TrueCart
