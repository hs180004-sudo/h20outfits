import { FAQItem, Review } from '../types';

export const STORE_INFO = {
  brandName: 'H20 OUTFITS',
  tagline: 'Premium Pakistani Fashion for Every Occasion',
  email: 'support@urbanvogue.pk',
  phone: '+92 300 1234567',
  whatsapp: '+923001234567',
  workingHours: 'Monday – Saturday: 10:00 AM – 8:00 PM',
  currency: 'Rs.',
  freeShippingThreshold: 3999,
  announcements: [
    '🚚 Free Shipping on Orders Above Rs. 3,999',
    '💳 Cash on Delivery Available Across Pakistan',
    '🔄 14-Day Easy Returns & Exchanges',
    '🔒 100% Secure Payments',
    '🇵🇰 Proudly Serving Customers All Across Pakistan'
  ],
  aboutUs: `H20 OUTFITS was founded with a simple vision: to provide premium-quality fashion at affordable prices. Our collections are designed for modern women and men who value comfort, elegance, and everyday style.

Every product is carefully selected, inspected, and packed to ensure you receive the best shopping experience.

Our goal is to deliver fashionable clothing across Pakistan while maintaining high standards of quality and customer service.`
};

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Sarah',
    rating: 5,
    comment: 'Excellent quality. Fabric is amazing.',
    date: '2 days ago',
    verified: true,
    city: 'Lahore'
  },
  {
    id: 'rev-2',
    author: 'Ayesha',
    rating: 5,
    comment: 'Delivery was fast and product was exactly as shown.',
    date: '5 days ago',
    verified: true,
    city: 'Karachi'
  },
  {
    id: 'rev-3',
    author: 'Fatima',
    rating: 5,
    comment: 'Highly recommended.',
    date: '1 week ago',
    verified: true,
    city: 'Islamabad'
  },
  {
    id: 'rev-4',
    author: 'Zainab M.',
    rating: 5,
    comment: 'The velvet embroidered suit exceeded my expectations. Beautiful packaging too!',
    date: '2 weeks ago',
    verified: true,
    city: 'Faisalabad'
  },
  {
    id: 'rev-5',
    author: 'Hamza K.',
    rating: 5,
    comment: 'Super crisp cotton Kurta set. Fit is 10/10 and Cash on delivery was seamless.',
    date: '3 weeks ago',
    verified: true,
    city: 'Rawalpindi'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How long does delivery take?',
    answer: 'Major cities: 2–4 working days. Other cities: 3–6 working days.'
  },
  {
    id: 'faq-2',
    question: 'Do you offer Cash on Delivery?',
    answer: 'Yes. Cash on Delivery is available all over Pakistan.'
  },
  {
    id: 'faq-3',
    question: 'Can I return my order?',
    answer: 'Yes. You can request a return within 14 days of receiving your parcel.'
  },
  {
    id: 'faq-4',
    question: 'Can I exchange the size?',
    answer: 'Yes. We offer easy size exchanges.'
  },
  {
    id: 'faq-5',
    question: 'Who pays exchange shipping?',
    answer: 'Customers pay the return courier charges unless the wrong or defective item was delivered.'
  },
  {
    id: 'faq-6',
    question: 'What if I receive the wrong item?',
    answer: 'We will replace it free of cost immediately.'
  },
  {
    id: 'faq-7',
    question: 'Can I cancel my order?',
    answer: 'Yes. Orders can be cancelled before dispatch.'
  },
  {
    id: 'faq-8',
    question: 'How can I track my order?',
    answer: 'Tracking details are sent via SMS and email once your parcel has been shipped.'
  },
  {
    id: 'faq-9',
    question: 'Which payment methods are available?',
    answer: 'Cash on Delivery, Debit Card, Credit Card, Bank Transfer, Easypaisa, and JazzCash.'
  },
  {
    id: 'faq-10',
    question: 'Are your products original?',
    answer: 'Yes. All products are quality checked before dispatch.'
  },
  {
    id: 'faq-11',
    question: 'Do you deliver internationally?',
    answer: 'Currently, we only deliver within Pakistan.'
  },
  {
    id: 'faq-12',
    question: "What if the size doesn't fit?",
    answer: 'You can request an exchange within 14 days.'
  },
  {
    id: 'faq-13',
    question: 'Are sale items exchangeable?',
    answer: 'Yes, unless marked as Final Sale.'
  }
];

export const POLICIES = {
  shipping: {
    title: 'Shipping Policy',
    content: [
      'Orders are processed within 24 hours of confirmation.',
      'Standard delivery usually takes 2–5 working days across Pakistan.',
      'Remote areas may require additional dispatch time (up to 6 working days).',
      'Shipping charges are calculated at checkout (FREE shipping on orders above Rs. 3,999).',
      'Customers receive an automated tracking number via SMS & Email once the order has been dispatched.'
    ]
  },
  returns: {
    title: 'Return Policy',
    content: [
      'Returns are accepted within 14 days of receiving your parcel.',
      'Products must be unused, unwashed, unaltered, and in original packaging with all tags attached.',
      'Refunds are processed after physical inspection of the returned item at our fulfillment hub.',
      'To initiate a return, contact our support team at support@urbanvogue.pk or WhatsApp +92 300 1234567.'
    ]
  },
  exchanges: {
    title: 'Exchange Policy',
    content: [
      'Size exchanges are available within 14 days.',
      'Replacement items are shipped after the returned item is received and checked.',
      'Customers pay the return courier charges unless the wrong or defective item was delivered (which we replace free of cost).',
      'Sale items are exchangeable unless explicitly marked as Final Sale.'
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    content: [
      'We respect your privacy and protect your personal information.',
      'Customer information is never sold or shared with third parties except where necessary to process payments, deliver orders through courier services, or comply with legal requirements.',
      'All credit card, debit card, Easypaisa, and JazzCash transactions are processed via 256-bit SSL encrypted payment gateways.'
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    content: [
      'Prices may change without prior notice based on seasonal promotions.',
      'Orders may be subject to cancellation due to sudden stock availability changes.',
      'We reserve the right to refuse or hold orders flagged for potential fraudulent details.',
      'Customers must provide accurate shipping address, phone number, and city for reliable courier delivery.'
    ]
  }
};

export const SIZE_GUIDE_DATA = {
  women: [
    { size: 'XS', chest: '34"', waist: '28"', hips: '36"', length: '38"' },
    { size: 'S', chest: '36"', waist: '30"', hips: '38"', length: '39"' },
    { size: 'M', chest: '38"', waist: '32"', hips: '40"', length: '40"' },
    { size: 'L', chest: '41"', waist: '35"', hips: '43"', length: '41"' },
    { size: 'XL', chest: '44"', waist: '38"', hips: '46"', length: '42"' }
  ],
  men: [
    { size: 'S', chest: '38"', shoulder: '17"', length: '40"', collar: '15"' },
    { size: 'M', chest: '40"', shoulder: '18"', length: '41"', collar: '15.5"' },
    { size: 'L', chest: '43"', shoulder: '19"', length: '42"', collar: '16.5"' },
    { size: 'XL', chest: '46"', shoulder: '20"', length: '43"', collar: '17.5"' },
    { size: 'XXL', chest: '49"', shoulder: '21"', length: '44"', collar: '18"' }
  ]
};

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Sukkur',
  'Larkana',
  'Mardan',
  'Gujrat',
  'Sahiwal',
  'Rahim Yar Khan',
  'Dera Ghazi Khan',
  'Mirpur (AJK)'
];
