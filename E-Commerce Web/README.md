# TrueCart - Setup Guide

## Adding Real Product Images

The store currently uses placeholder images. To add real product images:

### Option 1: Use Your Own Images

1. Place your product images in the `images/` folder
2. Update the `baseProducts` array in `script.js` with your image filenames
3. Recommended image size: 300x300px or larger
4. Supported formats: PNG, JPG, WebP

### Option 2: Use Free Stock Photos

Download from these sources:

- **Unsplash** (https://unsplash.com) - Free high-quality photos
- **Pexels** (https://pexels.com) - Free stock photos
- **Pixabay** (https://pixabay.com) - Free images

### Example Product Image Update

```javascript
{
    id: 1,
    name: 'Wireless Headphones',
    price: 22000,
    category: 'Electronics',
    rating: 4.5,
    image: 'images/headphones.png',  // ← Change this path
    stock: 500
}
```

## Features

✅ **Search Autocomplete** - Type to see instant suggestions
✅ **Real Product Images** - Professional product display
✅ **Invoice Generation** - Automatic PDF-ready invoice after payment
✅ **Social Media Links** - Facebook, Instagram, TikTok in footer
✅ **Responsive Design** - Works on all devices

## Testing

1. **Search**: Type "wireless" or "book" to see autocomplete
2. **Shopping**: Add items to cart and proceed to checkout
3. **Payment**: Use any 16-digit number (e.g., 4242424242424242)
4. **Invoice**: After payment, invoice opens in new window

---

For questions: support@truecart.com
