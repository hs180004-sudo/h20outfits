import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'h2o-001',
    name: 'Royal Velvet Embroidered 3-Piece Festive Ensemble',
    category: "Women's Collection",
    subCategory: 'Eastern Wear',
    price: 6499,
    originalPrice: 12999,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 128,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Micro Velvet 9000 & Silk Organza Dupatta',
    description: 'An exquisite 3-piece heavy embroidered velvet suit featuring intricate tilla embroidery, detailed neckline, hand-beaded cuffs, and a luxurious screen-printed organza dupatta.',
    details: [
      'Embroidered Velvet Front & Back (3 Meters)',
      'Organza Embroidered Neckline & Sleeves Patch',
      'Dyed Silk Trouser (2.5 Meters)',
      'Organza Printed Dupatta with Lace Borders (2.5 Meters)'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Emerald Green', hex: '#004d33' },
      { name: 'Maroon', hex: '#800020' },
      { name: 'Deep Navy', hex: '#0a192f' }
    ],
    tags: ['New Arrivals', 'Trending Now', 'Winter Collection', 'Limited Edition'],
    inStock: true,
    isBestSeller: true,
    isNewArrival: true
  },
  {
    id: 'h2o-002',
    name: 'Luxury Lawn Printed & Embroidered 3-Piece Suit',
    category: "Women's Collection",
    subCategory: 'Eastern Wear',
    price: 3999,
    originalPrice: 7999,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 214,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: '100% Breathable Swiss Lawn & Chiffon Dupatta',
    description: 'Ultra-lightweight premium Swiss lawn printed kameez with detailed resham embroidery patch on neckline, paired with a soft crinkle chiffon dupatta.',
    details: [
      'Digital Printed Lawn Shirt (3 Meters)',
      'Schiffli Embroidered Front Border',
      'Dyed Cambric Trouser (2.5 Meters)',
      'Digital Printed Crinkle Chiffon Dupatta (2.5 Meters)'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blush Pink', hex: '#ffc0cb' },
      { name: 'Mint Green', hex: '#98ff98' },
      { name: 'Peach', hex: '#ffdab9' }
    ],
    tags: ['Summer Collection', 'Trending Now', 'Best Sellers', 'Sale'],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'h2o-003',
    name: 'Classic Men Cotton Kurta Shalwar Suit',
    category: "Men's Collection",
    subCategory: 'Eastern Wear',
    price: 3499,
    originalPrice: 6999,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 96,
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: '100% Egyptian Soft Cotton',
    description: 'Tailored to perfection, this traditional Men’s Kurta Shalwar set offers timeless sophistication with minimalist cuff collar detailing and breathable all-day comfort.',
    details: [
      'Straight Fit Band Collar Kurta',
      'Concealed Button Placket',
      'Matching Pleated Shalwar',
      'Wrinkle-resistant luxury finish'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Off White', hex: '#f8f8f2' },
      { name: 'Slate Gray', hex: '#708090' },
      { name: 'Royal Black', hex: '#111111' }
    ],
    tags: ['New Arrivals', 'Best Sellers', 'Eastern Wear'],
    inStock: true,
    isBestSeller: true,
    isNewArrival: true
  },
  {
    id: 'h2o-004',
    name: 'Monochrome Linen Linen Co-Ord Set',
    category: 'Co-Ord Sets',
    subCategory: 'Western Wear',
    price: 2999,
    originalPrice: 5999,
    discountPercentage: 50,
    rating: 4.7,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Pure Soft Organic Linen Blend',
    description: 'A sleek, contemporary 2-piece oversized button-down tunic and wide-leg trouser co-ord set designed for effortless casual and semi-formal wear.',
    details: [
      'Oversized Drop-shoulder Shirt',
      'High-waisted Elasticated Trousers with Pockets',
      'Breathable all-season fabric',
      'Easy care & colorfast'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Beige Sand', hex: '#f5f5dc' },
      { name: 'Charcoal Black', hex: '#222222' },
      { name: 'Terracotta', hex: '#e2725b' }
    ],
    tags: ['Trending Now', 'New Arrivals', 'Summer Collection'],
    inStock: true,
    isNewArrival: true
  },
  {
    id: 'h2o-005',
    name: 'Floral Tiered Chiffon Maxi Dress',
    category: 'Maxi Dresses',
    subCategory: 'Western Wear',
    price: 3799,
    originalPrice: 7599,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 142,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Georgette Chiffon with Soft Silk Lining',
    description: 'An enchanting floor-length tiered maxi featuring delicate floral prints, elastic cuffs, and a flattering waist tie belt for a modest yet high-fashion look.',
    details: [
      'Full Sleeve with Smocked Cuffs',
      'Attached Soft Inner Lining',
      'Adjustable Waist Tie Belt',
      'Ankle Length Silhouette'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Lavender Floral', hex: '#e6e6fa' },
      { name: 'Sage Green', hex: '#9dc183' }
    ],
    tags: ['Trending Now', 'Best Sellers', 'Summer Collection'],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'h2o-006',
    name: 'Heavyweight Unisex Fleece Oversized Hoodie',
    category: 'Hoodies',
    subCategory: 'Western Wear',
    price: 2499,
    originalPrice: 4999,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 176,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: '350 GSM Heavy Cotton Fleece',
    description: 'Ultra-warm, plush fleece hoodie with a double-lined hood, kangaroo pocket, and minimal embroidered H2O logo on chest.',
    details: [
      '350 GSM Premium Brushed Fleece',
      'Ribbed Cuffs & Hem',
      'Kangaroo Front Pocket',
      'Preshrunk Fabric'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Midnight Black', hex: '#111111' },
      { name: 'Heather Gray', hex: '#d3d3d3' },
      { name: 'Forest Green', hex: '#228b22' }
    ],
    tags: ['Winter Collection', 'Trending Now', 'Sale'],
    inStock: true
  },
  {
    id: 'h2o-007',
    name: 'Athleisure Performance Cotton Tracksuit',
    category: 'Tracksuits',
    subCategory: 'Western Wear',
    price: 3299,
    originalPrice: 6599,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 105,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Combed Terry Cotton & Spandex',
    description: 'Dynamic 2-piece tracksuit featuring a zip-up jacket with side zip pockets and tapered jogger pants engineered for daily active lifestyle.',
    details: [
      'Full Zip-Up Jacket with Stand Collar',
      'Tapered Jogger Pant with Drawstring Waistband',
      'Deep Zippered Side Pockets',
      'Moisture-wicking breathable fabric'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Navy Blue', hex: '#000080' },
      { name: 'Olive Green', hex: '#556b2f' },
      { name: 'Black', hex: '#000000' }
    ],
    tags: ['Best Sellers', 'Winter Collection', 'New Arrivals'],
    inStock: true
  },
  {
    id: 'h2o-008',
    name: 'Handcrafted Pashmina Embroidered Shawl',
    category: 'Accessories',
    subCategory: 'Eastern Wear',
    price: 2199,
    originalPrice: 4399,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 62,
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Pure Soft Woolen Pashmina',
    description: 'Intricately woven Pashmina shawl adorned with traditional Kashmiri floral border embroidery. The ultimate winter statement accessory.',
    details: [
      'Dimensions: 2.5 Meters x 1 Meter',
      'Traditional Sozni Hand Embroidery Motif',
      'Fringed Edges',
      'Ultra Soft & Warm'
    ],
    sizes: ['Standard'],
    colors: [
      { name: 'Maroon', hex: '#800020' },
      { name: 'Beige Gold', hex: '#d4af37' },
      { name: 'Black Velvet', hex: '#111111' }
    ],
    tags: ['Limited Edition', 'Winter Collection', 'Accessories'],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'h2o-009',
    name: 'Men Premium Formal Velvet Waistcoat',
    category: "Men's Collection",
    subCategory: 'Eastern Wear',
    price: 2999,
    originalPrice: 5999,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 79,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Rich Micro Velvet with Satin Lining',
    description: 'Elevate your festive look with this structured velvet waistcoat featuring custom brass buttons, welt chest pocket, and smooth satin interior.',
    details: [
      'Mandarin Collar Design',
      'Custom Antique Metallic Buttons',
      'Three Functional Pockets',
      'Tailored Slim Fit'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Royal Blue', hex: '#4169e1' },
      { name: 'Maroon Red', hex: '#800020' },
      { name: 'Black Gold', hex: '#111111' }
    ],
    tags: ['Limited Edition', 'Eastern Wear', 'New Arrivals'],
    inStock: true
  },
  {
    id: 'h2o-010',
    name: 'Embroidered Cotton Jacquard Kurti',
    category: "Women's Collection",
    subCategory: 'Eastern Wear',
    price: 1999,
    originalPrice: 3999,
    discountPercentage: 50,
    rating: 4.6,
    reviewsCount: 94,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Jacquard Cotton',
    description: 'Pret ready-to-wear Jacquard Kurti featuring delicate Mirror-look thread embroidery along collar and cuffs.',
    details: [
      'Stitched Ready to Wear Shirt',
      'A-line Silhouette',
      'Embroidered Sleeve Hem',
      'Machine Washable'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Mustard Yellow', hex: '#ffdb58' },
      { name: 'Coral Red', hex: '#ff7f50' }
    ],
    tags: ['Sale', 'Summer Collection', 'Trending Now'],
    inStock: true
  },
  {
    id: 'h2o-011',
    name: 'Structured Tailored Blazer & Trouser Suit',
    category: 'Western Wear',
    subCategory: 'Western Wear',
    price: 4999,
    originalPrice: 9999,
    discountPercentage: 50,
    rating: 4.9,
    reviewsCount: 53,
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Crepe Poly-Rayon Blend',
    description: 'Chic double-breasted power blazer with matching high-waisted tailored pants for sleek modern formal occasions.',
    details: [
      'Double Breasted Front Buttons',
      'Lightly Padded Shoulders',
      'Straight Fit Trousers',
      'Lined Interior'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ivory White', hex: '#ffffff' },
      { name: 'Classic Navy', hex: '#000080' }
    ],
    tags: ['Limited Edition', 'New Arrivals'],
    inStock: true
  },
  {
    id: 'h2o-012',
    name: 'Handcrafted Traditional Khussa / Jutti',
    category: 'Accessories',
    subCategory: 'Eastern Wear',
    price: 1899,
    originalPrice: 3799,
    discountPercentage: 50,
    rating: 4.8,
    reviewsCount: 110,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=800'
    ],
    fabric: 'Genuine Leather Sole with Velvet Upper',
    description: 'Hand-beaded dabka & sequin work Khussa slippers with double padded leather inner for ultimate comfort during festive celebrations.',
    details: [
      'Handcrafted by Master Artisans in Multan',
      'Double Cushioned Insole',
      'Durable Rawhide Leather Sole',
      'Intricate Metallic Threadwork'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Gold Champagne', hex: '#e6ca65' },
      { name: 'Silver Dust', hex: '#c0c0c0' }
    ],
    tags: ['Best Sellers', 'Accessories', 'Sale'],
    inStock: true
  }
];
