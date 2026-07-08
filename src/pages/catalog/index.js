// Category Data with Sub-categories and Products
export const CATEGORIES = [
  { id: 'your-cat', name: 'Your Categories' },
  { id: 'men', name: 'Men Fashion' },
  { id: 'women', name: 'Women Fashion' },
  { id: 'home', name: 'Home & Living' },
  { id: 'kids', name: 'Kids & Toys' },
  { id: 'personal', name: 'Personal Care & Wellness'},
  { id: 'mobiles', name: 'Mobiles & Tablets',},
  { id: 'electronics', name: 'Consumer Electronics' },
];

// Sub-categories mapping
export const SUBCATEGORIES = {
  'Consumer Electronics': [
    'Computers & Accessories',
    'Electronics',
    'Mobile Accessories',
    'Gaming Accessories',
    'Cameras & Photography',
    'General Usage',
    'Speakers',
    'Headphones & Earphones',
    'TV Accessories',
    'Cables & Connectors',
    'DVD Players & Recorders',
  ],
  'Men Fashion': ['Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Shoes', 'Accessories'],
  'Women Fashion': ['Sarees', 'Kurtis', 'Dresses', 'Tops', 'Footwear', 'Bags'],
  // ... add more sub-categories
};

// Product data for each category
export const PRODUCTS = {
  'Your Categories': [
    { id: 1, name: 'Bluetooth Headphones', category: 'Consumer Electronics', icon: '🎧' },
  ],
  'Headphones & Earphones': [
    { id: 101, name: 'Sony WH-1000XM5', brand: 'Sony', price: 29999 },
    { id: 102, name: 'Bose QuietComfort 45', brand: 'Bose', price: 24999 },
    { id: 103, name: 'Apple AirPods Max', brand: 'Apple', price: 59900 },
    { id: 104, name: 'JBL Tune 760NC', brand: 'JBL', price: 7999 },
  ],
  // ... add more products
};

// Get category data with breadcrumb path
export const getCategoryData = (categoryName) => {
  const products = PRODUCTS[categoryName] || [];
  const subCats = SUBCATEGORIES[categoryName] || [];
  
  // Build breadcrumb path
  const path = [categoryName];
  
  return { products, subCats, path };
};

// Get breadcrumb path for navigation
export const getBreadcrumbPath = (category, subCategory, product) => {
  const path = [];
  if (category) path.push(category);
  if (subCategory) path.push(subCategory);
  if (product) path.push(product);
  return path;
};