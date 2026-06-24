// Product Data with PKR prices, Stock Quantities, and Descriptions - All Unique Products (41 items)
const products = [
  // Electronics (9 products)
  {
    id: 1,
    name: "Wireless Over-Ear Headphones",
    price: 2200,
    category: "Electronics",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    stock: 35,
    sold: 15,
    description:
      "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Features comfortable memory foam ear cushions and foldable design for portability. Perfect for music lovers and professionals.",
    specifications: [
      "Bluetooth 5.0",
      "30-hour battery",
      "Active Noise Cancellation",
      "Foldable design",
      "Built-in microphone",
    ],
  },
  {
    id: 2,
    name: "Minimalist Smart Watch",
    price: 5500,
    category: "Electronics",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    stock: 0,
    sold: 50,
    description:
      "Sleek smartwatch with fitness tracking, heart rate monitoring, and smartphone notifications. Features a stunning AMOLED display and 7-day battery life. Water-resistant up to 50 meters.",
    specifications: [
      "AMOLED Display",
      "Heart Rate Monitor",
      "GPS Tracking",
      "7-day battery",
      "Water-resistant 50m",
    ],
  },
  {
    id: 3,
    name: "Vintage Polaroid Camera",
    price: 18000,
    category: "Electronics",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80",
    stock: 22,
    sold: 28,
    description:
      "Classic instant camera that prints photos in seconds. Perfect for capturing memories at parties, events, and special occasions. Includes built-in flash and self-timer.",
    specifications: [
      "Instant photo printing",
      "Built-in flash",
      "Self-timer",
      "Auto-exposure",
      "Compatible with i-Type film",
    ],
  },
  {
    id: 4,
    name: "Next-Gen Gaming Console",
    price: 65000,
    category: "Electronics",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1592434134753-a70baf7979d5?w=500&q=80",
    stock: 12,
    sold: 38,
    description:
      "Powerful gaming console with 4K graphics, ray tracing, and ultra-fast SSD. Experience immersive gaming with 120fps support and exclusive titles. Includes wireless controller.",
    specifications: [
      "4K Gaming",
      "Ray Tracing",
      "Ultra-fast SSD",
      "120fps support",
      "Wireless controller included",
    ],
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    price: 12500,
    category: "Electronics",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    stock: 45,
    sold: 5,
    description:
      "Compact waterproof speaker with 360-degree sound. Features 12-hour battery life and deep bass. Perfect for outdoor adventures, beach trips, and pool parties.",
    specifications: [
      "360-degree sound",
      "Waterproof IPX7",
      "12-hour battery",
      "Deep bass",
      "Compact design",
    ],
  },
  {
    id: 6,
    name: 'Workstation Monitor 27"',
    price: 45000,
    category: "Electronics",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
    stock: 18,
    sold: 32,
    description:
      "Professional 27-inch QHD monitor with IPS panel and 99% sRGB color accuracy. Features adjustable stand, blue light filter, and multiple connectivity options. Ideal for designers and developers.",
    specifications: [
      "27-inch QHD",
      "IPS Panel",
      "99% sRGB",
      "Adjustable stand",
      "HDMI, DisplayPort, USB-C",
    ],
  },
  {
    id: 7,
    name: "Wireless Gaming Mouse",
    price: 6500,
    category: "Electronics",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80",
    stock: 0,
    sold: 50,
    description:
      "High-precision wireless gaming mouse with customizable RGB lighting and programmable buttons. Features 16,000 DPI sensor and 70-hour battery life. Ergonomic design for extended gaming sessions.",
    specifications: [
      "16,000 DPI sensor",
      "Wireless 2.4GHz",
      "70-hour battery",
      "RGB lighting",
      "6 programmable buttons",
    ],
  },
  {
    id: 8,
    name: "Mechanical Keyboard RGB",
    price: 12000,
    category: "Electronics",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    stock: 28,
    sold: 22,
    description:
      "Premium mechanical keyboard with tactile switches and customizable RGB backlighting. Features anti-ghosting technology and durable aluminum frame. Perfect for gaming and typing.",
    specifications: [
      "Mechanical switches",
      "RGB backlighting",
      "Anti-ghosting",
      "Aluminum frame",
      "USB-C connection",
    ],
  },
  {
    id: 9,
    name: "Noise-Cancelling Earbuds",
    price: 1800,
    category: "Electronics",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    stock: 40,
    sold: 10,
    description:
      "True wireless earbuds with active noise cancellation and transparency mode. Features 8-hour battery life per charge and wireless charging case. IPX4 water-resistant for workouts.",
    specifications: [
      "Active Noise Cancellation",
      "8-hour battery",
      "Wireless charging",
      "IPX4 water-resistant",
      "Touch controls",
    ],
  },

  // Sports (9 products)
  {
    id: 10,
    name: "Reflective Running Shoes",
    price: 15000,
    category: "Sports",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    stock: 30,
    sold: 20,
    description:
      "High-performance running shoes with responsive cushioning and reflective details for night running. Features breathable mesh upper and durable rubber outsole. Available in multiple sizes.",
    specifications: [
      "Responsive cushioning",
      "Reflective details",
      "Breathable mesh",
      "Durable outsole",
      "Lightweight design",
    ],
  },
  {
    id: 11,
    name: "Professional Tennis Racket",
    price: 3350,
    category: "Sports",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&q=80",
    stock: 15,
    sold: 35,
    description:
      "Tournament-grade tennis racket with graphite composite frame. Features large sweet spot and vibration dampening technology. Comes with protective cover. Ideal for intermediate to advanced players.",
    specifications: [
      "Graphite composite",
      "Large sweet spot",
      "Vibration dampening",
      "Protective cover included",
      "Professional grade",
    ],
  },
  {
    id: 12,
    name: "Adjustable Dumbbell Set",
    price: 28000,
    category: "Sports",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80",
    stock: 8,
    sold: 42,
    description:
      "Space-saving adjustable dumbbells with quick-change weight system. Adjusts from 5kg to 25kg per dumbbell. Includes storage tray and exercise guide. Perfect for home gym.",
    specifications: [
      "5-25kg per dumbbell",
      "Quick-change system",
      "Storage tray included",
      "Exercise guide",
      "Compact design",
    ],
  },
  {
    id: 13,
    name: "Moisture-Wicking Socks",
    price: 3500,
    category: "Sports",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80",
    stock: 100,
    sold: 0,
    description:
      "Premium athletic socks with moisture-wicking technology and arch support. Features cushioned sole and seamless toe. Pack of 3 pairs. Perfect for running, gym, and everyday wear.",
    specifications: [
      "Moisture-wicking",
      "Arch support",
      "Cushioned sole",
      "Seamless toe",
      "3-pair pack",
    ],
  },
  {
    id: 14,
    name: "Gym Duffel Bag",
    price: 7000,
    category: "Sports",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    stock: 25,
    sold: 25,
    description:
      "Spacious gym bag with separate shoe compartment and water bottle holder. Features durable water-resistant fabric and adjustable shoulder strap. Multiple pockets for organization.",
    specifications: [
      "Separate shoe compartment",
      "Water-resistant",
      "Multiple pockets",
      "Adjustable strap",
      "45L capacity",
    ],
  },
  {
    id: 15,
    name: "Resistance Bands Set",
    price: 6500,
    category: "Sports",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&q=80",
    stock: 50,
    sold: 0,
    description:
      "Complete resistance band set with 5 different resistance levels. Includes door anchor, handles, and ankle straps. Comes with workout guide and carrying bag. Perfect for home workouts.",
    specifications: [
      "5 resistance levels",
      "Door anchor included",
      "Handles and straps",
      "Workout guide",
      "Carrying bag",
    ],
  },
  {
    id: 16,
    name: "Stainless Water Bottle",
    price: 1500,
    category: "Sports",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    stock: 60,
    sold: 0,
    description:
      "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. Features leak-proof lid and wide mouth opening. BPA-free and dishwasher safe. 750ml capacity.",
    specifications: [
      "24-hour cold retention",
      "12-hour hot retention",
      "Leak-proof",
      "BPA-free",
      "750ml capacity",
    ],
  },
  {
    id: 17,
    name: "Foam Roller Massage",
    price: 5500,
    category: "Sports",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500&q=80",
    stock: 35,
    sold: 15,
    description:
      "High-density foam roller for muscle recovery and massage. Features textured surface for deep tissue massage. Lightweight and portable. Includes exercise guide for proper use.",
    specifications: [
      "High-density foam",
      "Textured surface",
      "Deep tissue massage",
      "Lightweight",
      "Exercise guide included",
    ],
  },
  {
    id: 18,
    name: "Basketball Official Size",
    price: 5500,
    category: "Sports",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500&q=80",
    stock: 42,
    sold: 8,
    description:
      "Official size basketball with superior grip and durability. Features composite leather cover and deep channel design. Suitable for indoor and outdoor play. Comes with inflation needle.",
    specifications: [
      "Official size 7",
      "Composite leather",
      "Deep channel design",
      "Indoor/outdoor",
      "Inflation needle included",
    ],
  },

  // Fashion (9 products)
  {
    id: 19,
    name: "Premium Denim Jacket",
    price: 4200,
    category: "Fashion",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
    stock: 20,
    sold: 30,
    description:
      "Classic denim jacket with modern fit and premium quality fabric. Features button closure and multiple pockets. Versatile piece that pairs well with any outfit. Available in multiple sizes.",
    specifications: [
      "Premium denim",
      "Modern fit",
      "Button closure",
      "Multiple pockets",
      "Machine washable",
    ],
  },
  {
    id: 20,
    name: "Classic White T-Shirt",
    price: 1500,
    category: "Fashion",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    stock: 80,
    sold: 0,
    description:
      "Essential white t-shirt made from 100% premium cotton. Features comfortable crew neck and regular fit. Pre-shrunk fabric ensures lasting fit. Pack of 2. Perfect wardrobe staple.",
    specifications: [
      "100% cotton",
      "Crew neck",
      "Regular fit",
      "Pre-shrunk",
      "2-pack",
    ],
  },
  {
    id: 21,
    name: "Modern Aviator Glasses",
    price: 1200,
    category: "Fashion",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
    stock: 0,
    sold: 50,
    description:
      "Stylish aviator sunglasses with UV400 protection and polarized lenses. Features lightweight metal frame and comfortable nose pads. Comes with protective case and cleaning cloth.",
    specifications: [
      "UV400 protection",
      "Polarized lenses",
      "Metal frame",
      "Protective case",
      "Cleaning cloth included",
    ],
  },

  {
    id: 23,
    name: "Leather Dress Shoes",
    price: 15000,
    category: "Fashion",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&q=80",
    stock: 16,
    sold: 34,
    description:
      "Handcrafted leather dress shoes with classic design. Features genuine leather upper and cushioned insole. Perfect for formal occasions and business wear. Available in multiple sizes.",
    specifications: [
      "Genuine leather",
      "Cushioned insole",
      "Classic design",
      "Handcrafted",
      "Formal wear",
    ],
  },
  {
    id: 24,
    name: "Casual Sneakers White",
    price: 8000,
    category: "Fashion",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80",
    stock: 32,
    sold: 18,
    description:
      "Versatile white sneakers with minimalist design. Features comfortable cushioned sole and breathable canvas upper. Perfect for everyday wear. Easy to clean and maintain.",
    specifications: [
      "Canvas upper",
      "Cushioned sole",
      "Minimalist design",
      "Breathable",
      "Easy to clean",
    ],
  },
  {
    id: 25,
    name: "Designer Wrist Watch",
    price: 8500,
    category: "Fashion",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80",
    stock: 5,
    sold: 45,
    description:
      "Luxury designer watch with automatic movement and sapphire crystal. Features stainless steel case and genuine leather strap. Water-resistant up to 100m. Comes with 2-year warranty.",
    specifications: [
      "Automatic movement",
      "Sapphire crystal",
      "Stainless steel",
      "Leather strap",
      "Water-resistant 100m",
    ],
  },
  {
    id: 26,
    name: "Wool Winter Coat",
    price: 5500,
    category: "Fashion",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80",
    stock: 12,
    sold: 38,
    description:
      "Elegant wool coat perfect for cold weather. Features double-breasted design and warm lining. Classic style that never goes out of fashion. Dry clean only. Available in multiple sizes.",
    specifications: [
      "Wool blend",
      "Double-breasted",
      "Warm lining",
      "Classic style",
      "Dry clean only",
    ],
  },
  {
    id: 27,
    name: "Canvas Backpack Vintage",
    price: 6000,
    category: "Fashion",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    stock: 28,
    sold: 22,
    description:
      "Vintage-style canvas backpack with leather accents. Features multiple compartments and padded laptop sleeve. Comfortable padded straps and durable construction. Perfect for daily use.",
    specifications: [
      "Canvas material",
      "Leather accents",
      "Laptop sleeve",
      "Multiple compartments",
      "Padded straps",
    ],
  },

  // Home (8 products)
  {
    id: 28,
    name: "Ceramic Pour-Over Coffee",
    price: 3600,
    category: "Home",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=500&q=80",
    stock: 10,
    sold: 40,
    description:
      "Premium ceramic pour-over coffee maker with elegant design. Features heat-resistant handle and precise drip control. Includes glass carafe and reusable filter. Makes 4-6 cups.",
    specifications: [
      "Ceramic construction",
      "Heat-resistant handle",
      "Glass carafe",
      "Reusable filter",
      "4-6 cup capacity",
    ],
  },
  {
    id: 29,
    name: "Hand-Painted Clay Pot",
    price: 4500,
    category: "Home",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500&q=80",
    stock: 45,
    sold: 5,
    description:
      "Beautiful hand-painted clay pot perfect for plants or decoration. Features unique artisan design and drainage hole. Each piece is one-of-a-kind. Suitable for indoor and outdoor use.",
    specifications: [
      "Hand-painted",
      "Drainage hole",
      "Artisan design",
      "Indoor/outdoor",
      "Unique piece",
    ],
  },
  {
    id: 30,
    name: "Minimalist Wall Clock",
    price: 3500,
    category: "Home",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&q=80",
    stock: 50,
    sold: 0,
    description:
      "Modern minimalist wall clock with silent movement. Features clean design and easy-to-read numbers. Battery operated. Perfect for any room. 30cm diameter.",
    specifications: [
      "Silent movement",
      "Minimalist design",
      "Battery operated",
      "30cm diameter",
      "Easy to read",
    ],
  },
  {
    id: 31,
    name: "Cozy Knit Throw Blanket",
    price: 12000,
    category: "Home",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500&q=80",
    stock: 35,
    sold: 15,
    description:
      "Soft and cozy knit throw blanket perfect for snuggling. Features chunky knit pattern and warm fabric. Machine washable. Available in multiple colors. 150cm x 200cm.",
    specifications: [
      "Chunky knit",
      "Soft fabric",
      "Machine washable",
      "150cm x 200cm",
      "Multiple colors",
    ],
  },
  {
    id: 32,
    name: "Decorative Photo Frame",
    price: 4500,
    category: "Home",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&q=80",
    stock: 70,
    sold: 0,
    description:
      "Elegant photo frame with classic design. Features high-quality glass and sturdy backing. Holds 8x10 inch photos. Can be displayed horizontally or vertically. Perfect gift idea.",
    specifications: [
      "8x10 inch",
      "High-quality glass",
      "Horizontal/vertical",
      "Sturdy backing",
      "Classic design",
    ],
  },
  {
    id: 33,
    name: "Bamboo Cutting Board",
    price: 1500,
    category: "Home",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80",
    stock: 55,
    sold: 0,
    description:
      "Eco-friendly bamboo cutting board with juice groove. Features durable construction and knife-friendly surface. Easy to clean and maintain. Includes hanging hole. 40cm x 30cm.",
    specifications: [
      "Bamboo material",
      "Juice groove",
      "Knife-friendly",
      "40cm x 30cm",
      "Hanging hole",
    ],
  },
  {
    id: 34,
    name: "Cotton Bed Sheets Set",
    price: 5000,
    category: "Home",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80",
    stock: 25,
    sold: 25,
    description:
      "Premium cotton bed sheet set with soft, breathable fabric. Includes fitted sheet, flat sheet, and 2 pillowcases. Deep pockets fit mattresses up to 16 inches. Machine washable. Queen size.",
    specifications: [
      "100% cotton",
      "Deep pockets",
      "Queen size",
      "Machine washable",
      "4-piece set",
    ],
  },
  {
    id: 35,
    name: "Ceramic Dinner Plate Set",
    price: 18000,
    category: "Home",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500&q=80",
    stock: 18,
    sold: 32,
    description:
      "Beautiful ceramic dinner plate set with modern design. Includes 4 dinner plates, 4 salad plates, and 4 bowls. Microwave and dishwasher safe. Chip-resistant. Perfect for everyday use.",
    specifications: [
      "12-piece set",
      "Ceramic material",
      "Microwave safe",
      "Dishwasher safe",
      "Chip-resistant",
    ],
  },

  // Beauty (6 products)
  {
    id: 36,
    name: "Natural Lipstick Set",
    price: 2500,
    category: "Beauty",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?w=500&q=80",
    stock: 40,
    sold: 10,
    description:
      "Natural lipstick set with 5 beautiful shades. Features moisturizing formula with vitamin E and natural ingredients. Long-lasting color and comfortable wear. Paraben-free and cruelty-free.",
    specifications: [
      "5 shades",
      "Natural ingredients",
      "Vitamin E",
      "Paraben-free",
      "Cruelty-free",
    ],
  },
  {
    id: 37,
    name: "High-Luster Nail Polish",
    price: 1500,
    category: "Beauty",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80",
    stock: 90,
    sold: 0,
    description:
      "Professional nail polish with high-shine finish. Features quick-dry formula and chip-resistant coating. Wide brush for easy application. Available in trendy colors. 15ml bottle.",
    specifications: [
      "Quick-dry",
      "Chip-resistant",
      "High-shine",
      "Wide brush",
      "15ml",
    ],
  },
  {
    id: 38,
    name: "Gentle Cleanser Foam",
    price: 1500,
    category: "Beauty",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80",
    stock: 48,
    sold: 2,
    description:
      "Gentle foaming cleanser suitable for all skin types. Features pH-balanced formula that removes impurities without stripping natural oils. Dermatologist tested. Fragrance-free. 150ml.",
    specifications: [
      "pH-balanced",
      "All skin types",
      "Dermatologist tested",
      "Fragrance-free",
      "150ml",
    ],
  },
  {
    id: 39,
    name: "Daily Sunscreen SPF 50",
    price: 2500,
    category: "Beauty",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80",
    stock: 33,
    sold: 17,
    description:
      "Broad-spectrum sunscreen with SPF 50 protection. Features lightweight, non-greasy formula that absorbs quickly. Water-resistant for 80 minutes. Suitable for face and body. 100ml.",
    specifications: [
      "SPF 50",
      "Broad-spectrum",
      "Water-resistant",
      "Non-greasy",
      "100ml",
    ],
  },
  {
    id: 40,
    name: "Argan Hair Oil",
    price: 1500,
    category: "Beauty",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&q=80",
    stock: 27,
    sold: 23,
    description:
      "Pure argan oil for hair nourishment and shine. Features organic formula rich in vitamins and antioxidants. Repairs damaged hair and reduces frizz. Suitable for all hair types. 50ml.",
    specifications: [
      "100% pure argan",
      "Organic",
      "Vitamin-rich",
      "Anti-frizz",
      "50ml",
    ],
  },
  {
    id: 41,
    name: "Luxury Perfume 100ml",
    price: 4500,
    category: "Beauty",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80",
    stock: 8,
    sold: 42,
    description:
      "Exquisite luxury perfume with sophisticated fragrance notes. Features long-lasting scent with top notes of citrus, heart notes of floral, and base notes of musk. Elegant bottle design. 100ml.",
    specifications: [
      "Long-lasting",
      "Sophisticated scent",
      "Elegant bottle",
      "100ml",
      "Premium quality",
    ],
  },
];

// LocalStorage Helper
const storage = {
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  get: (key) => JSON.parse(localStorage.getItem(key) || "null"),
  remove: (key) => localStorage.removeItem(key),
};

// Initialize
let currentProducts = [...products];
let selectedRating = 0;

// Helper: Check if user profile is complete
function isUserDetailsComplete(user) {
    if (!user) return false;
    return !!(user.email && user.fullName && user.contact && user.address && user.address.street && user.address.city && user.address.postalCode);
}

// Render Products
function renderProducts(productList) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = productList
    .map(
      (product) => `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col h-full group cursor-pointer" onclick="window.location.href='product-detail.html?id=${
          product.id
        }'">
            <div class="h-48 bg-gray-100 flex items-center justify-center p-4 relative">
                <img src="${product.image}" alt="${
        product.name
      }" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" onerror="this.src='https://via.placeholder.com/300x300/6366f1/ffffff?text=Product'">
                ${
                  product.stock === 0
                    ? '<span class="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">SOLD OUT</span>'
                    : ""
                }
                ${
                  product.stock > 0 && product.stock <= 10
                    ? '<span class="absolute top-2 right-2 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">LOW STOCK</span>'
                    : ""
                }
            </div>
            <div class="p-4 flex flex-col flex-grow">
                <h3 class="font-semibold text-lg mb-2 group-hover:text-slate-900 transition">${
                  product.name
                }</h3>
                <p class="text-gray-600 text-sm mb-2">${product.category}</p>
                
                <div class="flex items-center mb-2">
                    <span class="text-yellow-500">★</span>
                    <span class="ml-1 text-sm text-gray-600">${
                      product.rating
                    }</span>
                </div>
                
                <div class="text-xs text-gray-500 mb-2">
                    ${
                      product.stock > 0
                        ? `${product.stock} in stock`
                        : "Out of stock"
                    } • ${product.sold} sold
                </div>
                
                <div class="mt-auto pt-4 border-t">
                    <div class="flex justify-between items-center mb-3">
                        <span class="text-xl font-bold text-slate-900">PKR ${product.price.toLocaleString()}</span>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="event.stopPropagation(); window.location.href='product-detail.html?id=${
                          product.id
                        }'" class="flex-1 border border-slate-900 text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-50 text-sm font-medium transition active:scale-95">
                            See Details
                        </button>
                        <button onclick="event.stopPropagation(); addToCart(${
                          product.id
                        })" class="flex-1 bg-slate-900 text-white px-3 py-2 rounded-lg hover:bg-slate-800 text-sm font-medium transition transform hover:scale-105 active:scale-95 ${
        product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
      }" ${product.stock === 0 ? "disabled" : ""}>
                            ${
                              product.stock === 0
                                ? "Out of Stock"
                                : "Add to Cart"
                            }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

// Cart Functions
function addToCart(productId) {
  const user = storage.get("currentUser");
  if (!user) {
    if (confirm("Please login to add items to cart. Go to login?")) {
      window.location.href = "login.html";
    }
    return;
  }
  const product = products.find((p) => p.id === productId);
  let cart = storage.get("cart") || [];
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    if (existing.quantity >= product.stock) {
      alert("Max quantity reached!");
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  storage.set("cart", cart);
  updateCartCount();
  showToast(`${product.name} added to cart!`);
}

function updateCartCount() {
  const cart = storage.get("cart") || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById("cartCount");
  if (badge) {
    badge.textContent = count;
    badge.classList.remove("scale-100");
    badge.classList.add("scale-125");
    setTimeout(() => {
      badge.classList.remove("scale-125");
      badge.classList.add("scale-100");
    }, 200);
  }
}

function viewCart() {
  const user = storage.get("currentUser");
  if (!user) {
    if (confirm("Please login to view your cart. Go to login?")) {
      window.location.href = "login.html";
    }
    return;
  }
  const cart = storage.get("cart") || [];
  // Update page title
  // document.getElementById('pageTitle').textContent = `${currentProduct.name} - TrueCart`; // This line is commented out as currentProduct is not defined in this scope.

  const cartItems = document.getElementById("cartItems");
  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="text-center text-gray-500 py-8">Your cart is empty</p>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg animate-fade-in border border-gray-100">
                <img src="${item.image}" alt="${
          item.name
        }" class="w-16 h-16 object-contain rounded" onerror="this.src='https://via.placeholder.com/64'">
                <div class="flex-1">
                    <h3 class="font-semibold text-sm">${item.name}</h3>
                    <p class="text-gray-600 text-xs">PKR ${item.price.toLocaleString()}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateQuantity(${item.id}, ${
          item.quantity - 1
        })" class="w-6 h-6 bg-white border rounded hover:bg-gray-100 flex items-center justify-center">-</button>
                    <span class="w-6 text-center text-sm font-medium">${
                      item.quantity
                    }</span>
                    <button onclick="updateQuantity(${item.id}, ${
          item.quantity + 1
        })" class="w-6 h-6 bg-white border rounded hover:bg-gray-100 flex items-center justify-center">+</button>
                </div>
                <button onclick="removeFromCart(${
                  item.id
                })" class="text-red-500 hover:text-red-700 p-1">✕</button>
            </div>
        `
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalEl = document.getElementById("cartTotal");
  if (totalEl) totalEl.textContent = `PKR ${total.toLocaleString()}`;

  document.getElementById("cartModal").classList.remove("hidden");
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity < 1) return;
  const product = products.find((p) => p.id === productId);
  if (newQuantity > product.stock) {
    alert(`Sorry, only ${product.stock} items in stock`);
    return;
  }

  let cart = storage.get("cart") || [];
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.quantity = newQuantity;
    storage.set("cart", cart);
    viewCart();
    updateCartCount();
  }
}

function removeFromCart(productId) {
  let cart = storage.get("cart") || [];
  cart = cart.filter((item) => item.id !== productId);
  storage.set("cart", cart);
  viewCart();
  updateCartCount();
}

function closeCart() {
  document.getElementById("cartModal").classList.add("hidden");
}

// Checkout Navigation
function checkout() {
  const cart = storage.get("cart") || [];
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const user = storage.get("currentUser");
  if (!user) {
    alert("Please login to continue with checkout.");
    window.location.href = "login.html";
    return;
  }

  if (!isUserDetailsComplete(user)) {
    alert(
      "Please complete your order details (delivery address and contact) to proceed with checkout."
    );
    openCreateAccountModal(); // Use the same modal for profile updates
    return;
  }

  window.location.href = "checkout.html";
}

// Login Handler
function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const fullNameElement = document.getElementById("fullName");
  const fullName = fullNameElement ? fullNameElement.value : "Demo User";

  // Validate Email Domain
  if (!email.toLowerCase().endsWith("@gmail.com")) {
    alert("Please use a @gmail.com email address to login.");
    return;
  }

  // Check if user exists in registered users
  const users = storage.get("registeredUsers") || [];
  const existingUser = users.find((u) => u.email === email);

  if (existingUser) {
    storage.set("currentUser", existingUser);
  } else {
    // Simplified Login for demo
    if (email.length > 0) {
      const user = {
        email: email,
        fullName: fullName,
        token: "mock-token-" + Date.now(),
      };
      storage.set("currentUser", user);
    }
  }

  const btn = event.target.querySelector("button");
  btn.textContent = "Success!";
  btn.classList.add("bg-green-600");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 800);
}

// Registration / Profile Update Handler
function handleRegistration(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const contact = document.getElementById("contact").value;
  const street = document.getElementById("street").value;
  const city = document.getElementById("city").value;
  const state = document.getElementById("state").value;
  const postalCode = document.getElementById("postalCode").value;

  // Validate Email Domain
  if (!email.toLowerCase().endsWith("@gmail.com")) {
    alert("Only @gmail.com email addresses are allowed.");
    return;
  }

  // Validate passwords match
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  const currentUser = storage.get("currentUser");
  const users = storage.get("registeredUsers") || [];

  // If not logged in, check if email already exists
  if (!currentUser && users.find((u) => u.email === email)) {
    alert("Email already registered! Please login.");
    return;
  }

  // Create/Update user object
  const user = {
    ...(currentUser || {}),
    fullName,
    email,
    password, // In production, this should be hashed
    contact,
    address: {
      street,
      city,
      state,
      postalCode,
    },
    token: currentUser?.token || "token-" + Date.now(),
    updatedAt: new Date().toISOString(),
  };

  if (!currentUser) {
    user.createdAt = new Date().toISOString();
    users.push(user);
  } else {
    const index = users.findIndex(
      (u) => u.email === (currentUser.email || email)
    );
    if (index > -1) {
      users[index] = user;
    } else {
      users.push(user);
    }
  }

  storage.set("registeredUsers", users);
  storage.set("currentUser", user);

  // Close modal if it exists
  closeCreateAccountModal();

  alert(
    currentUser
      ? "Profile updated successfully!"
      : "Account created successfully!"
  );

  // Update UI immediately
  if (typeof updateAuthUI === "function") {
    updateAuthUI();
  } else {
    window.location.reload(); // Fallback
  }
}

// Payment Handler
function handlePayment(event) {
  event.preventDefault();

  // Get active payment type
  const paymentType =
    document.querySelector('input[name="paymentType"]:checked')?.value ||
    "card";

  if (paymentType === "card") {
    const cardNum = document.getElementById("cardNumber").value;
    const cvv = document.getElementById("cvv").value;

    // Basic Mock Validation
    if (
      cardNum.replace(/\s/g, "").length < 13 ||
      isNaN(cardNum.replace(/\s/g, ""))
    ) {
      alert("Invalid Card Number");
      return;
    }
    if (cvv.length < 3 || isNaN(cvv)) {
      alert("Invalid CVV");
      return;
    }
  } else if (paymentType === "mobile") {
    const mobileNum = document.getElementById("mobileNumber").value;
    if (mobileNum.length < 10 || isNaN(mobileNum)) {
      alert("Please enter a valid mobile number for JazzCash/EasyPaisa");
      return;
    }
  }

  // For COD, no specific validation needed for mock

  const btn = event.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = "Processing...";

  setTimeout(() => {
    // Generate invoice before clearing cart
    generateInvoice();
    storage.remove("cart");
  }, 2000);
}

// Invoice Generation
function generateInvoice() {
  const cart = storage.get("cart") || [];
  const user = storage.get("currentUser") || {
    fullName: "Guest",
    email: "guest@TrueCart.com",
  };
  const invoiceNumber = "INV-" + Date.now();
  const invoiceDate = new Date().toLocaleDateString("en-PK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  // Save order to history
  const order = {
    invoiceNumber,
    date: invoiceDate,
    timestamp: Date.now(),
    items: cart,
    subtotal,
    tax,
    total,
    status: "Completed",
    userEmail: user.email,
  };

  let orders = storage.get("orderHistory") || [];
  orders.unshift(order); // Add to beginning
  storage.set("orderHistory", orders);

  const invoiceHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Invoice ${invoiceNumber}</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
                .header { text-align: center; border-bottom: 3px solid #6366f1; padding-bottom: 20px; margin-bottom: 30px; }
                .header h1 { color: #6366f1; margin: 0; }
                .info-section { display: flex; justify-content: space-between; margin-bottom: 30px; }
                .info-box { flex: 1; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
                th { background-color: #f3f4f6; font-weight: bold; }
                .totals { text-align: right; margin-top: 20px; }
                .totals div { padding: 8px 0; }
                .total-final { font-size: 1.2em; font-weight: bold; color: #6366f1; border-top: 2px solid #6366f1; padding-top: 10px; }
                .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; }
                @media print { button { display: none; } }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>TrueCart</h1>
                <p>Invoice</p>
            </div>
            
            <div class="info-section">
                <div class="info-box">
                    <h3>Bill To:</h3>
                    <p><strong>${user.fullName}</strong><br>
                    ${user.email}</p>
                </div>
                <div class="info-box" style="text-align: right;">
                    <p><strong>Invoice #:</strong> ${invoiceNumber}<br>
                    <strong>Date:</strong> ${invoiceDate}<br>
                    <strong>Status:</strong> <span style="color: green;">PAID</span></p>
                </div>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart
                      .map(
                        (item) => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.category}</td>
                            <td>PKR ${item.price.toLocaleString()}</td>
                            <td>${item.quantity}</td>
                            <td>PKR ${(
                              item.price * item.quantity
                            ).toLocaleString()}</td>
                        </tr>
                    `
                      )
                      .join("")}
                </tbody>
            </table>
            
            <div class="totals">
                <div>Subtotal: PKR ${subtotal.toLocaleString()}</div>
                <div>Tax (5%): PKR ${tax.toLocaleString()}</div>
                <div class="total-final">Total: PKR ${total.toLocaleString()}</div>
            </div>
            
            <div class="footer">
                <p>Thank you for shopping with TrueCart!</p>
                <p>For support, contact: support@TrueCart.com | +92 300 1234567</p>
                <button onclick="window.print()" style="margin-top: 20px; padding: 10px 30px; background: #6366f1; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 16px;">Print Invoice</button>
                <button onclick="window.close()" style="margin-top: 20px; padding: 10px 30px; background: #6b7280; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 16px;">Close</button>
            </div>
        </body>
        </html>
    `;

  // Open invoice in new window
  const invoiceWindow = window.open("", "_blank");
  invoiceWindow.document.write(invoiceHTML);
  invoiceWindow.document.close();

  // Redirect to home after showing invoice
  setTimeout(() => {
    alert("Payment Successful! Invoice has been generated.");
    window.location.href = "index.html";
  }, 500);
}

// Load Checkout Summary
function loadCheckoutSummary() {
  const cart = storage.get("cart") || [];
  const container = document.getElementById("checkoutSummary");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Cart is empty</p>";
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  container.innerHTML = `
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 class="font-bold text-lg mb-4 text-gray-800">Order Summary</h3>
            <div class="space-y-3 mb-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                ${cart
                  .map(
                    (item) => `
                    <div class="flex justify-between text-sm py-2 border-b border-gray-100 last:border-0">
                        <span class="text-gray-600">${item.quantity}x ${
                      item.name
                    }</span>
                        <span class="font-semibold">PKR ${(
                          item.price * item.quantity
                        ).toLocaleString()}</span>
                    </div>
                `
                  )
                  .join("")}
            </div>
            <div class="border-t pt-4 flex justify-between font-bold text-lg text-slate-800">
                <span>Total</span>
                <span>PKR ${total.toLocaleString()}</span>
            </div>
        </div>
    `;
}

// Filter and Sort
function filterByCategory(category) {
  document.querySelectorAll(".category-btn").forEach((btn) => {
    if (
      btn.textContent === category ||
      (category === "All" && btn.textContent === "All")
    ) {
      btn.classList.add(
        "bg-slate-100",
        "text-slate-800",
        "ring-2",
        "ring-slate-200"
      );
    } else {
      btn.classList.remove(
        "bg-slate-100",
        "text-slate-800",
        "ring-2",
        "ring-slate-200"
      );
    }
  });

  if (category === "All") {
    currentProducts = [...products];
  } else {
    currentProducts = products.filter((p) => p.category === category);
  }
  renderProducts(currentProducts);

  const productsSection = document.getElementById("products");
  if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
}

function sortProducts() {
  const sortValue = document.getElementById("sortSelect").value;
  if (sortValue === "price-low") {
    currentProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-high") {
    currentProducts.sort((a, b) => b.price - a.price);
  } else if (sortValue === "rating") {
    currentProducts.sort((a, b) => b.rating - a.rating);
  }
  renderProducts(currentProducts);
}

function searchProducts() {
  const input =
    document.getElementById("searchInput") ||
    document.getElementById("mobileSearchInput");
  const query = input.value.toLowerCase();
  currentProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  );
  renderProducts(currentProducts);
  const productsSection = document.getElementById("products");
  if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });

  // Hide suggestions after search
  hideSuggestions();
}

// Search Autocomplete
function showSearchSuggestions(inputId) {
  const input = document.getElementById(inputId);
  const query = input.value.toLowerCase();

  if (query.length < 1) {
    hideSuggestions();
    return;
  }

  const matches = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    )
    .slice(0, 5); // Show top 5 matches

  let suggestionsBox = document.getElementById("searchSuggestions");
  if (!suggestionsBox) {
    suggestionsBox = document.createElement("div");
    suggestionsBox.id = "searchSuggestions";
    suggestionsBox.className =
      "absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-lg shadow-lg z-50 max-h-60 overflow-y-auto";
    input.parentElement.style.position = "relative";
    input.parentElement.appendChild(suggestionsBox);
  }

  if (matches.length === 0) {
    suggestionsBox.innerHTML =
      '<div class="p-3 text-gray-500 text-sm">No products found</div>';
  } else {
    suggestionsBox.innerHTML = matches
      .map(
        (product) => `
            <div onclick="selectProduct('${
              product.name
            }')" class="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0 flex items-center gap-3">
                <img src="${product.image}" alt="${
          product.name
        }" class="w-10 h-10 object-contain" onerror="this.src='https://via.placeholder.com/40'">
                <div class="flex-1">
                    <div class="font-medium text-sm">${product.name}</div>
                    <div class="text-xs text-gray-500">${
                      product.category
                    } • PKR ${product.price.toLocaleString()}</div>
                </div>
            </div>
        `
      )
      .join("");
  }

  suggestionsBox.style.display = "block";
}

function selectProduct(productName) {
  const input =
    document.getElementById("searchInput") ||
    document.getElementById("mobileSearchInput");
  input.value = productName;
  searchProducts();
}

function hideSuggestions() {
  const suggestionsBox = document.getElementById("searchSuggestions");
  if (suggestionsBox) {
    suggestionsBox.style.display = "none";
  }
}

// Auth State Check
function checkAuth() {
  const user = storage.get("currentUser");
  if (user) {
    window.location.href = "account.html";
  } else {
    window.location.href = "login.html";
  }
}

// Utilities
function toggleMobileMenu() {
  document.getElementById("mobileMenu").classList.toggle("hidden");
}

function openCreateAccountModal() {
  const user = storage.get("currentUser");
  const modal = document.getElementById("createAccountModal");
  if (!modal) return;

  // Update modal content based on context (Create Account vs Order Details)
  const title = modal.querySelector("h2");
  const submitBtn = modal.querySelector('button[type="submit"]');

  if (user) {
    if (title) title.textContent = "Order Details";
    if (submitBtn) submitBtn.textContent = "Save Details";

    // Pre-fill fields if user exists
    document.getElementById("fullName").value = user.fullName || "";
    document.getElementById("email").value = user.email || "";
    document.getElementById("contact").value = user.contact || "";
    if (user.address) {
      document.getElementById("street").value = user.address.street || "";
      document.getElementById("city").value = user.address.city || "";
      document.getElementById("state").value = user.address.state || "";
      document.getElementById("postalCode").value = user.address.postalCode || "";
    }
  } else {
    if (title) title.textContent = "Create Account";
    if (submitBtn) submitBtn.textContent = "Create Account";
  }

  modal.classList.remove("hidden");
}

function closeCreateAccountModal() {
  document.getElementById("createAccountModal").classList.add("hidden");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className =
    "fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-xl z-50 transform transition-all duration-300 translate-y-0 opacity-100 flex items-center gap-2";
  toast.innerHTML = `<span class="text-green-400">✓</span> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(100%)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function scrollToProducts() {
  const productsSection = document.getElementById("products");
  if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
}

// Set rating functions for feedback
function setRating(rating) {
  selectedRating = rating;
  document.getElementById("feedbackRating").value = rating;
  const stars = document.querySelectorAll(".rating-star");
  stars.forEach((star, index) => {
    star.style.color = index < rating ? "#FBBF24" : "#D1D5DB"; // Yellow-400 vs Gray-300
  });
}

function submitFeedback(event) {
  event.preventDefault();
  // (Existing feedback logic simplified for brevity but functional)
  const feedback = {
    name: document.getElementById("feedbackName").value,
    message: document.getElementById("feedbackMessage").value,
    rating: selectedRating,
    date: new Date().toLocaleDateString(),
  };

  let feedbacks = storage.get("feedbacks") || [];
  feedbacks.unshift(feedback);
  storage.set("feedbacks", feedbacks);

  document.getElementById("feedbackForm").reset();
  setRating(0);
  document.getElementById("feedbackSuccess").classList.remove("hidden");
  renderFeedbacks();
}

function renderFeedbacks() {
  const feedbacks = storage.get("feedbacks") || [];
  const list = document.getElementById("feedbackList");
  if (!list) return;

  if (feedbacks.length === 0) {
    list.innerHTML = '<p class="text-gray-500 italic">No reviews yet.</p>';
    return;
  }
  // Render logic...
  list.innerHTML =
    '<h3 class="font-bold mb-4">Recent Reviews</h3>' +
    feedbacks
      .slice(0, 3)
      .map(
        (fb) => `
        <div class="border-b border-gray-100 pb-4 mb-4">
             <div class="flex justify-between mb-1">
                <span class="font-bold text-sm">${fb.name}</span>
                <span class="text-yellow-400 text-sm">${"★".repeat(
                  fb.rating
                )}</span>
             </div>
             <p class="text-gray-600 text-sm">${fb.message}</p>
        </div>
    `
      )
      .join("");
}

// Update Auth UI logic separated for reusability
function updateAuthUI() {
  const user = storage.get("currentUser");
  const authBtn = document.getElementById("authButton");
  const authBtnMobile = document.getElementById("authButtonMobile");
  const createBtn = document.getElementById("createAccountBtn");
  const createBtnMobile = document.getElementById("createAccountBtnMobile");

  if (user) {
    const name = user.fullName.split(" ")[0];
    if (authBtn) {
      authBtn.textContent = `Hi, ${name}`;
      authBtn.parentElement.onclick = () =>
        (window.location.href = "account.html");
    }
    if (authBtnMobile) {
      authBtnMobile.textContent = `Hi, ${name}`;
      authBtnMobile.onclick = () => (window.location.href = "account.html");
    }

    // Instead of hiding, rename "Create Account" to "Order Details"
    if (createBtn) createBtn.textContent = "Order Details";
    if (createBtnMobile) createBtnMobile.textContent = "Order Details";
  } else {
    if (authBtn) {
      authBtn.textContent = "Login";
      authBtn.parentElement.onclick = () =>
        (window.location.href = "account.html");
    }
    if (authBtnMobile) {
      authBtnMobile.textContent = "Login";
      authBtnMobile.onclick = () => (window.location.href = "account.html");
    }
    if (createBtn) createBtn.textContent = "Create Account";
    if (createBtnMobile) createBtnMobile.textContent = "Create Account";
  }
}

// Initialize
window.onload = function () {
  renderProducts(products);
  updateCartCount();
  renderFeedbacks();
  loadCheckoutSummary(); // Will fail gracefully if not on checkout page
  updateAuthUI();
};

// Order History Functions
function loadOrderHistory() {
  const orders = storage.get("orderHistory") || [];
  const ordersList = document.getElementById("ordersList");
  if (!ordersList) return;

  if (orders.length === 0) {
    ordersList.innerHTML =
      '<p class="text-gray-500 text-center py-8">No orders yet. Start shopping!</p>';
    return;
  }

  ordersList.innerHTML = orders
    .map((order) => {
      // Check if order is eligible for cancellation (within 24 hours)
      const orderDate = order.timestamp || new Date(order.date).getTime();
      const now = Date.now();
      const hoursDiff = (now - orderDate) / (1000 * 60 * 60);
      const canCancel =
        hoursDiff <= 24 &&
        order.status !== "Cancelled" &&
        order.status !== "Delivered";

      return `
        <div class="border border-gray-200 rounded-lg p-6 mb-4 hover:shadow-md transition">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="font-bold text-lg text-gray-900">${
                      order.invoiceNumber
                    }</h3>
                    <p class="text-sm text-gray-600">${order.date}</p>
                </div>
                <span class="px-3 py-1 ${
                  order.status === "Cancelled"
                    ? "bg-red-100 text-red-700"
                    : order.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-100 text-blue-700"
                } rounded-full text-sm font-semibold">${order.status}</span>
            </div>
            
            <div class="space-y-2 mb-4">
                ${order.items
                  .map(
                    (item) => `
                    <div class="flex items-center gap-3 text-sm">
                        <img src="${item.image}" alt="${
                      item.name
                    }" class="w-12 h-12 object-contain rounded" onerror="this.src='https://via.placeholder.com/48'">
                        <div class="flex-1">
                            <p class="font-medium text-gray-900">${
                              item.name
                            }</p>
                            <p class="text-gray-600">Qty: ${
                              item.quantity
                            } × PKR ${item.price.toLocaleString()}</p>
                        </div>
                    </div>
                `
                  )
                  .join("")}
            </div>
            
            <div class="flex justify-between items-center pt-4 border-t gap-2">
                <span class="font-bold text-lg text-slate-900">Total: PKR ${order.total.toLocaleString()}</span>
                <div class="flex gap-2">
                    <button onclick="removeOrder('${
                      order.invoiceNumber
                    }')" class="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-medium transition" title="Remove from history">
                        ✕
                    </button>
                    ${
                      canCancel
                        ? `
                        <button onclick="showCancelModal('${order.invoiceNumber}')" class="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-medium transition">
                            Cancel Order
                        </button>
                    `
                        : ""
                    }
                    ${
                      order.status === "Completed"
                        ? `
                        <button onclick="initiateReturn('${order.invoiceNumber}')" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition">
                            Request Return
                        </button>
                    `
                        : ""
                    }
                </div>
            </div>
        </div>
    `;
    })
    .join("");
}

// Order Cancellation Functions
let orderToCancel = null;

function showCancelModal(invoiceNumber) {
  orderToCancel = invoiceNumber;
  document.getElementById("cancelOrderModal").classList.remove("hidden");
}

function closeCancelModal() {
  orderToCancel = null;
  document.getElementById("cancelOrderModal").classList.add("hidden");
  // Reset selection
  const radios = document.getElementsByName("cancelReason");
  radios.forEach((r) => (r.checked = false));
}

function confirmCancelOrder() {
  if (!orderToCancel) return;

  const radios = document.getElementsByName("cancelReason");
  let selectedReason = null;
  for (const radio of radios) {
    if (radio.checked) {
      selectedReason = radio.value;
      break;
    }
  }

  if (!selectedReason) {
    alert("Please select a reason for cancellation");
    return;
  }

  let orders = storage.get("orderHistory") || [];
  const orderIndex = orders.findIndex((o) => o.invoiceNumber === orderToCancel);

  if (orderIndex > -1) {
    orders[orderIndex].status = "Cancelled";
    orders[orderIndex].cancelReason = selectedReason;
    orders[orderIndex].cancelledAt = new Date().toISOString();

    // Refund Logic
    const refundAmount = orders[orderIndex].total;
    let currentUser = storage.get("currentUser");
    if (currentUser) {
      currentUser.walletBalance =
        (currentUser.walletBalance || 0) + refundAmount;
      storage.set("currentUser", currentUser);

      // Update registered users list as well to persist across logins
      let users = storage.get("registeredUsers") || [];
      const userIndex = users.findIndex((u) => u.email === currentUser.email);
      if (userIndex > -1) {
        users[userIndex].walletBalance = currentUser.walletBalance;
        storage.set("registeredUsers", users);
      }
    }

    storage.set("orderHistory", orders);
    loadOrderHistory();

    // Update wallet UI if available
    if (typeof loadProfile === "function") {
      loadProfile();
    }

    showToast(
      `Order cancelled. PKR ${refundAmount.toLocaleString()} refunded to your wallet.`
    );
  }

  closeCancelModal();
}

function loadReturns() {
  const returns = storage.get("returnRequests") || [];
  const returnsList = document.getElementById("returnsList");
  if (!returnsList) return;

  if (returns.length === 0) {
    returnsList.innerHTML =
      '<p class="text-gray-500 text-center py-8">No return requests.</p>';
    return;
  }

  returnsList.innerHTML = returns
    .map(
      (returnReq) => `
        <div class="border border-gray-200 rounded-lg p-6 mb-4">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="font-bold text-lg text-gray-900">Return Request #${
                      returnReq.returnId
                    }</h3>
                    <p class="text-sm text-gray-600">Order: ${
                      returnReq.invoiceNumber
                    }</p>
                    <p class="text-sm text-gray-600">Requested: ${
                      returnReq.requestDate
                    }</p>
                </div>
                <span class="px-3 py-1 ${
                  returnReq.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : returnReq.status === "Approved"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                } rounded-full text-sm font-semibold">${returnReq.status}</span>
            </div>
            
            <div class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-700"><strong>Reason:</strong> ${
                  returnReq.reason
                }</p>
            </div>
        </div>
    `
    )
    .join("");
}

function initiateReturn(invoiceNumber) {
  const reason = prompt("Please provide a reason for return:");
  if (!reason || reason.trim() === "") {
    alert("Return reason is required.");
    return;
  }

  const returnRequest = {
    returnId: "RET-" + Date.now(),
    invoiceNumber,
    reason: reason.trim(),
    requestDate: new Date().toLocaleDateString("en-PK"),
    status: "Pending",
  };

  let returns = storage.get("returnRequests") || [];
  returns.unshift(returnRequest);
  storage.set("returnRequests", returns);

  alert("Return request submitted successfully!");
  loadReturns();

  // Switch to returns tab
  if (typeof showTab === "function") {
    showTab("returns");
  }
}

function removeOrder(invoiceNumber) {
  if (
    !confirm(
      "Are you sure you want to remove this order from your history? This cannot be undone."
    )
  )
    return;

  let orders = storage.get("orderHistory") || [];
  orders = orders.filter((o) => o.invoiceNumber !== invoiceNumber);
  storage.set("orderHistory", orders);

  loadOrderHistory();
  showToast("Order removed from history");
}
