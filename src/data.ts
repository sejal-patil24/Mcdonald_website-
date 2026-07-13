import { Product, Offer, Restaurant } from './types';

export const CATEGORIES = [
  'Burgers', 'Chicken', 'Wraps', 'Breakfast', 'Fries & Sides', 'Happy Meal', 'Desserts', 'Drinks'
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Big Mac®',
    description: 'Two 100% beef patties, a slice of cheese, lettuce, onion and pickles. And the sauce. That unbeatable, tasty Big Mac® sauce.',
    price: 4.89,
    calories: 493,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Burgers',
    ingredients: ['Beef Patty', 'Big Mac Bun', 'Cheese', 'Lettuce', 'Onion', 'Pickles', 'Big Mac Sauce'],
    allergens: ['Wheat', 'Milk', 'Eggs', 'Mustard'],
    nutrition: { protein: '26g', carbs: '42g', fat: '24g', salt: '2.2g' }
  },
  {
    id: 'p2',
    name: 'McChicken® Sandwich',
    description: 'Crispy coated chicken with lettuce and our sandwich sauce, in a soft, sesame topped bun.',
    price: 4.29,
    calories: 369,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Chicken',
    ingredients: ['Chicken Patty', 'Sesame Bun', 'Lettuce', 'Sandwich Sauce'],
    allergens: ['Wheat', 'Eggs', 'Mustard', 'Sesame'],
    nutrition: { protein: '17g', carbs: '41g', fat: '15g', salt: '1.4g' }
  },
  {
    id: 'p3',
    name: 'Spicy Veggie One',
    description: 'A tasty veggie dipper wrap with spicy relish, crisp lettuce, red onion and tomato, all wrapped in a soft, toasted tortilla.',
    price: 4.09,
    calories: 365,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Wraps',
    dietary: ['Vegetarian', 'Vegan'],
    isSpicy: true,
    ingredients: ['Veggie Dipper', 'Tortilla', 'Spicy Relish', 'Lettuce', 'Tomato', 'Red Onion'],
    allergens: ['Wheat', 'Mustard'],
    nutrition: { protein: '10g', carbs: '52g', fat: '11g', salt: '1.2g' }
  },
  {
    id: 'p4',
    name: 'Fries',
    description: 'Fluffy on the inside and crispy on the outside, our fries are cut from whole potatoes. That\'s why they\'re so delicious.',
    price: 1.69,
    calories: 337,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Fries & Sides',
    dietary: ['Vegetarian', 'Vegan']
  },
  {
    id: 'p5',
    name: 'Sausage & Egg McMuffin®',
    description: 'A pork sausage patty, lightly seasoned with herbs, a free-range egg and a slice of cheese, in a hot, toasted English muffin.',
    price: 3.59,
    calories: 419,
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Breakfast'
  },
  {
    id: 'p6',
    name: 'McFlurry®',
    description: 'Soft dairy ice cream, swirled with your choice of topping.',
    price: 1.49,
    calories: 258,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Desserts',
    dietary: ['Vegetarian']
  },
  {
    id: 'p7',
    name: 'McCrispy®',
    description: '100% chicken breast fillet in a crispy, crunchy coating. Served with classic mayonnaise and iceberg lettuce in a sesame topped bun.',
    price: 5.29,
    calories: 484,
    image: 'https://images.unsplash.com/photo-1615486171448-4af62ab35d03?auto=format&fit=crop&q=80&w=800&h=600',
    category: 'Chicken',
    isNew: true
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'o1',
    title: '£1.99 Big Mac®',
    description: 'Get a Big Mac for just £1.99 when you order through the app.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800&h=600',
    expiry: 'Valid until 31 Oct',
    type: 'app',
    savings: 'Save £2.90'
  },
  {
    id: 'o2',
    title: 'Free Delivery Weekend',
    description: 'Enjoy free delivery on all orders over £15 this weekend.',
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=800&h=600',
    expiry: 'Ends Sunday',
    type: 'delivery',
    savings: 'Free Delivery'
  },
  {
    id: 'o3',
    title: 'Student Meal Deal',
    description: 'Show your student ID in the app to get a free Cheeseburger with any Extra Value Meal.',
    image: 'https://images.unsplash.com/photo-1603064752734-4c48eff53d05?auto=format&fit=crop&q=80&w=800&h=600',
    expiry: 'Ongoing',
    type: 'student',
    savings: 'Free Item'
  }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'London - Oxford Street',
    address: '123 Oxford Street, London, W1D 2HG',
    distance: 0.8,
    isOpen: true,
    hours: 'Open 24/7',
    features: ['McDelivery', 'Drive-Thru', 'PlayPlace', 'Free Wi-Fi'],
    coordinates: { lat: 51.5145, lng: -0.1384 }
  },
  {
    id: 'r2',
    name: 'London - Leicester Square',
    address: '45 Leicester Sq, London, WC2H 7LT',
    distance: 1.2,
    isOpen: true,
    hours: '06:00 - 02:00',
    features: ['McDelivery', 'Click & Serve', 'Free Wi-Fi'],
    coordinates: { lat: 51.5103, lng: -0.1299 }
  }
];
