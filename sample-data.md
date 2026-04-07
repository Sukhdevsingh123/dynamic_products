# Sample Data for Dynamic Product System

## 📱 Sample Categories to Add

### 1. Mobile Phones Category
```json
{
  "name": "mobile-phones",
  "displayName": "Mobile Phones",
  "description": "Smartphone category with full technical specifications",
  "attributes": [
    {
      "name": "ram",
      "type": "select",
      "required": true,
      "placeholder": "Select RAM capacity",
      "options": ["4GB", "6GB", "8GB", "12GB", "16GB"],
      "order": 1
    },
    {
      "name": "storage",
      "type": "select",
      "required": true,
      "placeholder": "Select storage capacity",
      "options": ["64GB", "128GB", "256GB", "512GB"],
      "order": 2
    },
    {
      "name": "processor",
      "type": "text",
      "required": true,
      "placeholder": "Enter processor type (e.g., A15 Bionic, Snapdragon 8 Gen 2)",
      "validation": {
        "minLength": 2,
        "maxLength": 50
      },
      "order": 3
    },
    {
      "name": "color",
      "type": "multiselect",
      "required": false,
      "placeholder": "Available colors",
      "options": ["Black", "White", "Blue", "Red", "Green", "Purple"],
      "order": 4
    },
    {
      "name": "displaySize",
      "type": "select",
      "required": true,
      "placeholder": "Display size",
      "options": ["5.4\"", "6.1\"", "6.7\"", "6.8\""],
      "order": 5
    },
    {
      "name": "has5G",
      "type": "boolean",
      "required": false,
      "placeholder": "5G connectivity",
      "order": 6
    },
    {
      "name": "batteryCapacity",
      "type": "number",
      "required": true,
      "placeholder": "Battery capacity in mAh",
      "validation": {
        "min": 1000,
        "max": 10000
      },
      "order": 7
    }
  ],
  "isActive": true,
  "icon": "smartphone",
  "order": 1
}
```

### 2. Bangles Category
```json
{
  "name": "bangles",
  "displayName": "Fashion Bangles",
  "description": "Traditional and modern fashion bangles for women",
  "attributes": [
    {
      "name": "material",
      "type": "select",
      "required": true,
      "placeholder": "Select material",
      "options": ["Gold", "Silver", "Brass", "Wood", "Glass", "Plastic", "Stainless Steel"],
      "order": 1
    },
    {
      "name": "size",
      "type": "select",
      "required": true,
      "placeholder": "Select size",
      "options": ["Small", "Medium", "Large", "Extra Large"],
      "order": 2
    },
    {
      "name": "weight",
      "type": "number",
      "required": false,
      "placeholder": "Weight in grams",
      "validation": {
        "min": 10,
        "max": 500
      },
      "order": 3
    },
    {
      "name": "style",
      "type": "multiselect",
      "required": false,
      "placeholder": "Style preferences",
      "options": ["Traditional", "Modern", "Designer", "Casual", "Party Wear"],
      "order": 4
    },
    {
      "name": "hasStones",
      "type": "boolean",
      "required": false,
      "placeholder": "Has precious stones",
      "order": 5
    },
    {
      "name": "occasion",
      "type": "select",
      "required": false,
      "placeholder": "Best occasion",
      "options": ["Daily Wear", "Wedding", "Party", "Festival", "Office"],
      "order": 6
    }
  ],
  "isActive": true,
  "icon": "bangle",
  "order": 2
}
```

### 3. Laptops Category
```json
{
  "name": "laptops",
  "displayName": "Laptops",
  "description": "Professional and personal laptops with technical specifications",
  "attributes": [
    {
      "name": "processor",
      "type": "select",
      "required": true,
      "placeholder": "Select processor",
      "options": ["Intel i5", "Intel i7", "Intel i9", "AMD Ryzen 5", "AMD Ryzen 7", "Apple M1", "Apple M2"],
      "order": 1
    },
    {
      "name": "ram",
      "type": "select",
      "required": true,
      "placeholder": "RAM capacity",
      "options": ["8GB", "16GB", "32GB", "64GB"],
      "order": 2
    },
    {
      "name": "storage",
      "type": "select",
      "required": true,
      "placeholder": "Storage type and capacity",
      "options": ["256GB SSD", "512GB SSD", "1TB SSD", "2TB SSD"],
      "order": 3
    },
    {
      "name": "displaySize",
      "type": "select",
      "required": true,
      "placeholder": "Display size",
      "options": ["13\"", "14\"", "15.6\"", "16\"", "17\""],
      "order": 4
    },
    {
      "name": "graphics",
      "type": "select",
      "required": false,
      "placeholder": "Graphics card",
      "options": ["Integrated", "NVIDIA RTX 3050", "NVIDIA RTX 3060", "NVIDIA RTX 3070", "NVIDIA RTX 4060"],
      "order": 5
    },
    {
      "name": "operatingSystem",
      "type": "select",
      "required": true,
      "placeholder": "Operating system",
      "options": ["Windows 11", "macOS", "Ubuntu", "Chrome OS"],
      "order": 6
    },
    {
      "name": "weight",
      "type": "number",
      "required": false,
      "placeholder": "Weight in kg",
      "validation": {
        "min": 0.5,
        "max": 5.0
      },
      "order": 7
    }
  ],
  "isActive": true,
  "icon": "laptop",
  "order": 3
}
```

## 📦 Sample Products to Add

### 1. iPhone 15 Pro (Mobile Phones)
```json
{
  "name": "iPhone 15 Pro",
  "category": "69d444f4c1d11798795ceeb",
  "description": "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system",
  "highlights": [
    "A17 Pro chip with 6-core CPU",
    "Titanium design with ceramic shield",
    "Pro camera system with 5x telephoto",
    "USB-C connectivity",
    "Dynamic Island technology"
  ],
  "pricing": {
    "basePrice": 999,
    "salePrice": 899,
    "currency": "USD"
  },
  "attributes": {
    "ram": "8GB",
    "storage": "256GB",
    "processor": "A17 Pro",
    "color": ["Black", "Blue"],
    "displaySize": "6.1\"",
    "has5G": true,
    "batteryCapacity": 3274
  }
}
```

### 2. Samsung Galaxy S24 Ultra (Mobile Phones)
```json
{
  "name": "Samsung Galaxy S24 Ultra",
  "category": "69d444f4c1d11798795ceeb",
  "description": "Flagship Android phone with S Pen, advanced AI features, and premium build",
  "highlights": [
    "Snapdragon 8 Gen 3 processor",
    "S Pen included",
    "200MP main camera",
    "5000mAh battery",
    "AI-powered features"
  ],
  "pricing": {
    "basePrice": 1199,
    "currency": "USD"
  },
  "attributes": {
    "ram": "12GB",
    "storage": "512GB",
    "processor": "Snapdragon 8 Gen 3",
    "color": ["Black"],
    "displaySize": "6.8\"",
    "has5G": true,
    "batteryCapacity": 5000
  }
}
```

### 3. Gold Wedding Bangle (Bangles)
```json
{
  "name": "Traditional Gold Wedding Bangle",
  "category": "69d4079ae2de1cacd26e0f0d",
  "description": "Elegant 22K gold bangle with traditional meenakari design, perfect for wedding occasions",
  "highlights": [
    "22K pure gold",
    "Traditional meenakari artwork",
    "Adjustable size",
    "Wedding collection",
    "Handcrafted design"
  ],
  "pricing": {
    "basePrice": 899,
    "currency": "USD"
  },
  "attributes": {
    "material": "Gold",
    "size": "Medium",
    "weight": 45,
    "style": ["Traditional", "Wedding"],
    "hasStones": true,
    "occasion": "Wedding"
  }
}
```

### 4. Silver Casual Bangle (Bangles)
```json
{
  "name": "Modern Silver Casual Bangle",
  "category": "69d4079ae2de1cacd26e0f0d",
  "description": "Contemporary sterling silver bangle with minimalist design for daily wear",
  "highlights": [
    "925 sterling silver",
    "Minimalist design",
    "Lightweight comfort",
    "Daily wear suitable",
    "Hypoallergenic"
  ],
  "pricing": {
    "basePrice": 149,
    "salePrice": 99,
    "currency": "USD"
  },
  "attributes": {
    "material": "Silver",
    "size": "Small",
    "weight": 25,
    "style": ["Modern", "Casual"],
    "hasStones": false,
    "occasion": "Daily Wear"
  }
}
```

### 5. MacBook Pro 14" (Laptops)
```json
{
  "name": "MacBook Pro 14-inch",
  "category": "laptop-category-id-here",
  "description": "Professional laptop with M3 Pro chip, stunning Liquid Retina XDR display, and all-day battery life",
  "highlights": [
    "M3 Pro chip",
    "14-inch Liquid Retina XDR display",
    "18-hour battery life",
    "Advanced camera system",
    "Six-speaker sound system"
  ],
  "pricing": {
    "basePrice": 1999,
    "currency": "USD"
  },
  "attributes": {
    "processor": "Apple M3 Pro",
    "ram": "16GB",
    "storage": "512GB SSD",
    "displaySize": "14\"",
    "graphics": "Integrated",
    "operatingSystem": "macOS",
    "weight": 1.6
  }
}
```

### 6. Dell XPS 15 (Laptops)
```json
{
  "name": "Dell XPS 15",
  "category": "laptop-category-id-here",
  "description": "High-performance Windows laptop with stunning 4K display and premium build quality",
  "highlights": [
    "Intel Core i7 processor",
    "4K OLED display",
    "NVIDIA RTX 4060 graphics",
    "32GB RAM",
    "1TB SSD storage"
  ],
  "pricing": {
    "basePrice": 1799,
    "salePrice": 1599,
    "currency": "USD"
  },
  "attributes": {
    "processor": "Intel i7",
    "ram": "32GB",
    "storage": "1TB SSD",
    "displaySize": "15.6\"",
    "graphics": "NVIDIA RTX 4060",
    "operatingSystem": "Windows 11",
    "weight": 2.1
  }
}
```

## 🎯 How to Use This Data

### Adding Categories:
1. Go to `/add-category` page
2. Copy and paste any category JSON above
3. Submit to create the category with all attributes

### Adding Products:
1. Go to `/add-product` page
2. Select the appropriate category
3. The form will automatically render with the correct fields
4. Fill in the product details
5. Submit to create the product

### Testing Search:
1. Go to `/search` page
2. Try searching for:
   - "iPhone" (should find iPhone products)
   - "Gold" (should find gold bangle)
   - "MacBook" (should find laptop)
3. Use category filters to narrow results

## 🚀 Benefits of This Sample Data

- **Demonstrates all field types**: text, select, multiselect, boolean, number
- **Shows validation**: min/max lengths, number ranges
- **Realistic pricing**: Base prices, sale prices, currencies
- **Rich descriptions**: Professional product descriptions
- **Comprehensive highlights**: Key selling points
- **Proper categorization**: Each product in correct category

This data will help you test the complete dynamic system! 🎉
