import type { Crop } from './types';

export const crops: Crop[] = [
  {
    id: '1',
    name: 'Organic Tomatoes',
    price: 2.99,
    unit: 'kg',
    quantity: 50,
    location: 'Green Valley Farm, CA',
    farmer: 'John Appleseed',
    description: 'Fresh, juicy organic tomatoes, grown without pesticides. Perfect for salads, sauces, and sandwiches.',
    imageId: 'tomatoes'
  },
  {
    id: '2',
    name: 'Crunchy Carrots',
    price: 1.50,
    unit: 'bunch',
    quantity: 100,
    location: 'Sunshine Meadows, OR',
    farmer: 'Jane Doe',
    description: 'A bunch of sweet and crunchy carrots, rich in vitamins. Great for snacking or roasting.',
    imageId: 'carrots'
  },
  {
    id: '3',
    name: 'Crisp Green Lettuce',
    price: 2.00,
    unit: 'head',
    quantity: 75,
    location: 'Green Valley Farm, CA',
    farmer: 'John Appleseed',
    description: 'A large head of crisp and refreshing green leaf lettuce. The perfect base for any salad.',
    imageId: 'lettuce'
  },
  {
    id: '4',
    name: 'Russet Potatoes',
    price: 3.50,
    unit: '5lb bag',
    quantity: 80,
    location: 'Old Mill Farm, ID',
    farmer: 'Peter Pan',
    description: 'Versatile Russet potatoes, ideal for baking, mashing, or frying. A staple for any kitchen.',
    imageId: 'potatoes'
  },
  {
    id: '5',
    name: 'Sweet Strawberries',
    price: 4.00,
    unit: 'pint',
    quantity: 40,
    location: 'Sunshine Meadows, OR',
    farmer: 'Jane Doe',
    description: 'Ripe and juicy strawberries, picked at the peak of sweetness. Enjoy them fresh or in desserts.',
    imageId: 'strawberries'
  },
  {
    id: '6',
    name: 'Colorful Bell Peppers',
    price: 1.25,
    unit: 'each',
    quantity: 120,
    location: 'Green Valley Farm, CA',
    farmer: 'John Appleseed',
    description: 'A mix of red, yellow, and green bell peppers. Adds color and flavor to any dish.',
    imageId: 'bell-peppers'
  }
];

export const farmerListings = crops.filter(crop => crop.farmer === 'John Appleseed');
