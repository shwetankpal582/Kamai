export const categories = [
  { id: 1, name: 'All', icon: '🍽️' },
  { id: 2, name: 'Pizza', icon: '🍕' },
  { id: 3, name: 'Burgers', icon: '🍔' },
  { id: 4, name: 'Indian', icon: '🍛' },
  { id: 5, name: 'Sushi', icon: '🍣' },
  { id: 6, name: 'Desserts', icon: '🍰' },
  { id: 7, name: 'Chinese', icon: '🥡' },
  { id: 8, name: 'Italian', icon: '🍝' },
];

export const restaurants = [
  {
    id: 1,
    name: 'Bella Italia',
    image: 'https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYzMTM0ODA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    cuisines: ['Italian', 'Pizza', 'Pasta'],
    rating: 4.5,
    deliveryTime: '25-30 min',
    offer: '50% OFF',
    isOpen: true,
    category: 'Pizza'
  },
  {
    id: 2,
    name: 'Burger House',
    image: 'https://images.unsplash.com/photo-1671106672702-5626deb87b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzYzMjM1OTAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    cuisines: ['American', 'Burgers', 'Fast Food'],
    rating: 4.3,
    deliveryTime: '20-25 min',
    offer: '30% OFF',
    isOpen: true,
    category: 'Burgers'
  },
  {
    id: 3,
    name: 'Spice Garden',
    image: 'https://images.unsplash.com/photo-1680359873864-43e89bf248ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmb29kJTIwdGhhbGl8ZW58MXx8fHwxNzYzMjM1OTAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    cuisines: ['Indian', 'Curry', 'Tandoor'],
    rating: 4.6,
    deliveryTime: '30-35 min',
    offer: null,
    isOpen: true,
    category: 'Indian'
  },
  {
    id: 4,
    name: 'Tokyo Sushi Bar',
    image: 'https://images.unsplash.com/photo-1700324806631-adc453ec77db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3NjMxNjM5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    cuisines: ['Japanese', 'Sushi', 'Asian'],
    rating: 4.7,
    deliveryTime: '35-40 min',
    offer: '20% OFF',
    isOpen: false,
    category: 'Sushi'
  },
  {
    id: 5,
    name: 'Sweet Treats',
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NjMxNDQ4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    cuisines: ['Desserts', 'Bakery', 'Cafe'],
    rating: 4.8,
    deliveryTime: '15-20 min',
    offer: null,
    isOpen: true,
    category: 'Desserts'
  },
  {
    id: 6,
    name: 'Mediterranean Delights',
    image: 'https://images.unsplash.com/photo-1717158776685-d4b7c346e1a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzYzMTYxMjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    cuisines: ['Mediterranean', 'Greek', 'Healthy'],
    rating: 4.4,
    deliveryTime: '25-30 min',
    offer: '40% OFF',
    isOpen: true,
    category: 'All'
  }
];

export const menuItems = {
  // Bella Italia Menu
  1: [
    {
      id: 101,
      name: 'Margherita Pizza',
      description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
      price: 12.99,
      gst: 5,
      isVeg: true,
      category: 'Pizza',
      image: 'https://images.unsplash.com/photo-1707896543317-da87bde75ff6?w=400',
      variants: [
        { name: 'Small (8")', price: 12.99 },
        { name: 'Medium (12")', price: 16.99 },
        { name: 'Large (16")', price: 20.99 },
        { name: 'Extra Large (20")', price: 24.99 }
      ],
      addons: [
        { name: 'Extra Cheese', price: 2.99, type: 'optional' },
        { name: 'Fresh Basil', price: 1.49, type: 'optional' },
        { name: 'Cherry Tomatoes', price: 1.99, type: 'optional' },
        { name: 'Garlic Oil Drizzle', price: 0.99, type: 'optional' },
        { name: 'Buffalo Mozzarella', price: 3.49, type: 'optional' }
      ]
    },
    {
      id: 102,
      name: 'Pepperoni Pizza',
      description: 'Loaded with spicy pepperoni slices and mozzarella cheese',
      price: 14.99,
      gst: 5,
      isVeg: false,
      category: 'Pizza',
      image: 'https://images.unsplash.com/photo-1564271822403-0e2f9f11b16e?w=400',
      variants: [
        { name: 'Small (8")', price: 14.99 },
        { name: 'Medium (12")', price: 18.99 },
        { name: 'Large (16")', price: 22.99 },
        { name: 'Extra Large (20")', price: 26.99 }
      ],
      addons: [
        { name: 'Double Pepperoni', price: 4.99, type: 'optional' },
        { name: 'Extra Cheese', price: 2.99, type: 'optional' },
        { name: 'Jalapenos', price: 1.49, type: 'optional' },
        { name: 'Black Olives', price: 1.99, type: 'optional' },
        { name: 'Banana Peppers', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 103,
      name: 'Veggie Supreme Pizza',
      description: 'Bell peppers, onions, mushrooms, olives, and fresh vegetables',
      price: 13.99,
      gst: 5,
      isVeg: true,
      category: 'Pizza',
      image: 'https://images.unsplash.com/photo-1635832801146-102d3bb7f88e?w=400',
      variants: [
        { name: 'Small (8")', price: 13.99 },
        { name: 'Medium (12")', price: 17.99 },
        { name: 'Large (16")', price: 21.99 },
        { name: 'Extra Large (20")', price: 25.99 }
      ],
      addons: [
        { name: 'Mushrooms', price: 2.49, type: 'optional' },
        { name: 'Broccoli', price: 2.49, type: 'optional' },
        { name: 'Spinach', price: 2.49, type: 'optional' },
        { name: 'Sun-dried Tomatoes', price: 2.99, type: 'optional' },
        { name: 'Artichoke Hearts', price: 3.49, type: 'optional' }
      ]
    },
    {
      id: 104,
      name: 'BBQ Chicken Pizza',
      description: 'Grilled chicken, BBQ sauce, red onions, and cilantro',
      price: 15.99,
      gst: 5,
      isVeg: false,
      category: 'Pizza',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
      variants: [
        { name: 'Small (8")', price: 15.99 },
        { name: 'Medium (12")', price: 19.99 },
        { name: 'Large (16")', price: 23.99 },
        { name: 'Extra Large (20")', price: 27.99 }
      ],
      addons: [
        { name: 'Extra Chicken', price: 4.99, type: 'optional' },
        { name: 'Bacon', price: 3.49, type: 'optional' },
        { name: 'Red Onions', price: 1.49, type: 'optional' },
        { name: 'Pineapple', price: 1.99, type: 'optional' },
        { name: 'Ranch Dip', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 105,
      name: 'Fettuccine Alfredo',
      description: 'Creamy parmesan sauce with fettuccine pasta',
      price: 11.99,
      gst: 5,
      isVeg: true,
      category: 'Pasta',
      image: 'https://images.unsplash.com/photo-1599749012259-126a66c5f674?w=400',
      variants: [
        { name: 'Regular', price: 11.99 },
        { name: 'Large', price: 14.99 },
        { name: 'Family Size', price: 19.99 },
        { name: 'With Grilled Chicken', price: 15.99 }
      ],
      addons: [
        { name: 'Grilled Chicken', price: 4.99, type: 'optional' },
        { name: 'Shrimp', price: 5.99, type: 'optional' },
        { name: 'Broccoli', price: 2.49, type: 'optional' },
        { name: 'Garlic Bread', price: 3.99, type: 'optional' },
        { name: 'Extra Parmesan', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 106,
      name: 'Spaghetti Bolognese',
      description: 'Traditional meat sauce with spaghetti and herbs',
      price: 12.99,
      gst: 5,
      isVeg: false,
      category: 'Pasta',
      image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=400',
      variants: [
        { name: 'Regular', price: 12.99 },
        { name: 'Large', price: 15.99 },
        { name: 'Family Size', price: 20.99 },
        { name: 'Extra Meat', price: 16.99 }
      ],
      addons: [
        { name: 'Meatballs', price: 4.49, type: 'optional' },
        { name: 'Italian Sausage', price: 4.99, type: 'optional' },
        { name: 'Garlic Bread', price: 3.99, type: 'optional' },
        { name: 'Parmesan Cheese', price: 1.99, type: 'optional' },
        { name: 'Fresh Basil', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 107,
      name: 'Penne Arrabbiata',
      description: 'Spicy tomato sauce with penne pasta and red chili flakes',
      price: 10.99,
      gst: 5,
      isVeg: true,
      category: 'Pasta',
      image: 'https://images.unsplash.com/photo-1728309375543-c5906f8dbf60?w=400',
      variants: [
        { name: 'Regular', price: 10.99 },
        { name: 'Large', price: 13.99 },
        { name: 'Extra Spicy', price: 10.99 },
        { name: 'Mild', price: 10.99 }
      ],
      addons: [
        { name: 'Grilled Vegetables', price: 3.49, type: 'optional' },
        { name: 'Olives', price: 1.99, type: 'optional' },
        { name: 'Capers', price: 1.99, type: 'optional' },
        { name: 'Garlic Bread', price: 3.99, type: 'optional' },
        { name: 'Extra Chili', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 108,
      name: 'Tiramisu',
      description: 'Classic Italian dessert with coffee-soaked ladyfingers',
      price: 6.99,
      gst: 5,
      isVeg: true,
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?w=400',
      variants: [
        { name: 'Single Serving', price: 6.99 },
        { name: 'Double Serving', price: 11.99 },
        { name: 'Family Size', price: 18.99 },
        { name: 'Chocolate Tiramisu', price: 7.99 }
      ],
      addons: [
        { name: 'Extra Cocoa Powder', price: 0.99, type: 'optional' },
        { name: 'Whipped Cream', price: 1.49, type: 'optional' },
        { name: 'Fresh Berries', price: 2.49, type: 'optional' },
        { name: 'Espresso Shot Side', price: 2.99, type: 'optional' }
      ]
    },
    {
      id: 109,
      name: 'Garlic Bread',
      description: 'Toasted bread with garlic butter and herbs',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Sides',
      image: 'https://images.unsplash.com/photo-1722925576626-c3831b163620?w=400',
      variants: [
        { name: 'Regular (4 pcs)', price: 4.99 },
        { name: 'Large (8 pcs)', price: 7.99 },
        { name: 'Cheese Garlic Bread', price: 6.99 },
        { name: 'Stuffed Garlic Bread', price: 8.99 }
      ],
      addons: [
        { name: 'Extra Cheese', price: 2.49, type: 'optional' },
        { name: 'Marinara Dip', price: 1.49, type: 'optional' },
        { name: 'Ranch Dip', price: 1.49, type: 'optional' },
        { name: 'Extra Garlic', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 110,
      name: 'Caesar Salad',
      description: 'Crisp romaine lettuce with Caesar dressing and croutons',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Salads',
      image: 'https://images.unsplash.com/photo-1725030660031-585ea459d55f?w=400',
      variants: [
        { name: 'Regular', price: 8.99 },
        { name: 'Large', price: 11.99 },
        { name: 'With Grilled Chicken', price: 12.99 },
        { name: 'With Shrimp', price: 14.99 }
      ],
      addons: [
        { name: 'Grilled Chicken', price: 4.99, type: 'optional' },
        { name: 'Extra Parmesan', price: 1.99, type: 'optional' },
        { name: 'Bacon Bits', price: 2.49, type: 'optional' },
        { name: 'Extra Croutons', price: 1.49, type: 'optional' },
        { name: 'Anchovies', price: 2.99, type: 'optional' }
      ]
    },
    {
      id: 111,
      name: 'Italian Soda',
      description: 'Refreshing carbonated drink with fruit flavors',
      price: 3.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1663575493307-0785ed547992?w=400',
      variants: [
        { name: 'Lemon', price: 3.99 },
        { name: 'Strawberry', price: 3.99 },
        { name: 'Peach', price: 3.99 },
        { name: 'Mixed Berry', price: 4.49 }
      ],
      addons: [
        { name: 'Cream Float', price: 1.49, type: 'optional' },
        { name: 'Extra Ice', price: 0.00, type: 'optional' },
        { name: 'Fresh Mint', price: 0.99, type: 'optional' },
        { name: 'Lime Wedge', price: 0.49, type: 'optional' }
      ]
    }
  ],

  // Burger House Menu
  2: [
    {
      id: 201,
      name: 'Classic Cheeseburger',
      description: 'Beef patty with cheddar cheese, lettuce, tomato, and special sauce',
      price: 8.99,
      gst: 5,
      isVeg: false,
      category: 'Burgers',
      image: 'https://images.unsplash.com/photo-1603508102983-99b101395d1a?w=400',
      variants: [
        { name: 'Single Patty', price: 8.99 },
        { name: 'Double Patty', price: 12.99 },
        { name: 'Triple Patty', price: 15.99 },
        { name: 'With Bacon', price: 10.99 }
      ],
      addons: [
        { name: 'Extra Cheese Slice', price: 1.49, type: 'optional' },
        { name: 'Bacon', price: 2.99, type: 'optional' },
        { name: 'Avocado', price: 2.49, type: 'optional' },
        { name: 'Fried Egg', price: 1.99, type: 'optional' },
        { name: 'Grilled Onions', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 202,
      name: 'Veggie Burger',
      description: 'Plant-based patty with fresh vegetables and vegan mayo',
      price: 7.99,
      gst: 5,
      isVeg: true,
      category: 'Burgers',
      image: 'https://images.unsplash.com/photo-1562634382-d41bfc15aa4a?w=400',
      variants: [
        { name: 'Single Patty', price: 7.99 },
        { name: 'Double Patty', price: 11.99 },
        { name: 'Vegan Cheese', price: 8.99 },
        { name: 'Gluten-Free Bun', price: 8.99 }
      ],
      addons: [
        { name: 'Vegan Cheese', price: 1.99, type: 'optional' },
        { name: 'Avocado', price: 2.49, type: 'optional' },
        { name: 'Grilled Mushrooms', price: 2.49, type: 'optional' },
        { name: 'Extra Veggies', price: 1.49, type: 'optional' },
        { name: 'Hummus', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 203,
      name: 'BBQ Bacon Burger',
      description: 'Beef patty with BBQ sauce, crispy bacon, and onion rings',
      price: 10.99,
      gst: 5,
      isVeg: false,
      category: 'Burgers',
      image: 'https://images.unsplash.com/photo-1718912053452-462af446bb8d?w=400',
      variants: [
        { name: 'Single Patty', price: 10.99 },
        { name: 'Double Patty', price: 14.99 },
        { name: 'Extra Bacon', price: 12.99 },
        { name: 'Spicy BBQ', price: 10.99 }
      ],
      addons: [
        { name: 'Extra Bacon', price: 2.99, type: 'optional' },
        { name: 'Onion Rings', price: 2.49, type: 'optional' },
        { name: 'Cheddar Cheese', price: 1.49, type: 'optional' },
        { name: 'Jalapenos', price: 1.49, type: 'optional' },
        { name: 'Coleslaw', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 204,
      name: 'Chicken Burger',
      description: 'Crispy fried chicken with mayo and pickles',
      price: 9.49,
      gst: 5,
      isVeg: false,
      category: 'Burgers',
      image: 'https://images.unsplash.com/photo-1588638429038-82e9c812fb40?w=400',
      variants: [
        { name: 'Crispy Fried', price: 9.49 },
        { name: 'Grilled', price: 9.49 },
        { name: 'Spicy', price: 9.99 },
        { name: 'Double Chicken', price: 13.49 }
      ],
      addons: [
        { name: 'Extra Chicken', price: 4.49, type: 'optional' },
        { name: 'Swiss Cheese', price: 1.49, type: 'optional' },
        { name: 'Buffalo Sauce', price: 0.99, type: 'optional' },
        { name: 'Ranch Dressing', price: 0.99, type: 'optional' },
        { name: 'Lettuce Wrap (No Bun)', price: 0.00, type: 'optional' }
      ]
    },
    {
      id: 205,
      name: 'French Fries',
      description: 'Crispy golden fries with sea salt',
      price: 3.99,
      gst: 5,
      isVeg: true,
      category: 'Sides',
      image: 'https://images.unsplash.com/photo-1717294978892-cef673e1d17b?w=400',
      variants: [
        { name: 'Small', price: 3.99 },
        { name: 'Medium', price: 4.99 },
        { name: 'Large', price: 5.99 },
        { name: 'Loaded Fries', price: 7.99 }
      ],
      addons: [
        { name: 'Cheese Sauce', price: 1.99, type: 'optional' },
        { name: 'Bacon Bits', price: 2.49, type: 'optional' },
        { name: 'Chili', price: 2.99, type: 'optional' },
        { name: 'Ranch Dip', price: 0.99, type: 'optional' },
        { name: 'Truffle Oil', price: 2.49, type: 'optional' }
      ]
    },
    {
      id: 206,
      name: 'Onion Rings',
      description: 'Beer-battered crispy onion rings',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Sides',
      image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400',
      variants: [
        { name: 'Small (6 pcs)', price: 4.99 },
        { name: 'Medium (10 pcs)', price: 6.99 },
        { name: 'Large (15 pcs)', price: 8.99 },
        { name: 'Spicy Onion Rings', price: 5.49 }
      ],
      addons: [
        { name: 'BBQ Sauce', price: 0.99, type: 'optional' },
        { name: 'Ranch Dip', price: 0.99, type: 'optional' },
        { name: 'Honey Mustard', price: 0.99, type: 'optional' },
        { name: 'Chipotle Mayo', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 207,
      name: 'Chicken Wings',
      description: 'Crispy wings with your choice of sauce',
      price: 9.99,
      gst: 5,
      isVeg: false,
      category: 'Sides',
      image: 'https://images.unsplash.com/photo-1631897788978-da06ec45adcb?w=400',
      variants: [
        { name: '6 Wings', price: 9.99 },
        { name: '12 Wings', price: 16.99 },
        { name: '18 Wings', price: 22.99 },
        { name: '24 Wings', price: 28.99 }
      ],
      addons: [
        { name: 'Buffalo Sauce', price: 0.99, type: 'optional' },
        { name: 'BBQ Sauce', price: 0.99, type: 'optional' },
        { name: 'Honey Garlic', price: 0.99, type: 'optional' },
        { name: 'Blue Cheese Dip', price: 1.49, type: 'optional' },
        { name: 'Celery Sticks', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 208,
      name: 'Chocolate Milkshake',
      description: 'Thick and creamy chocolate milkshake',
      price: 5.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400',
      variants: [
        { name: 'Regular', price: 5.99 },
        { name: 'Large', price: 7.99 },
        { name: 'With Whipped Cream', price: 6.99 },
        { name: 'Oreo Milkshake', price: 6.99 }
      ],
      addons: [
        { name: 'Whipped Cream', price: 1.49, type: 'optional' },
        { name: 'Extra Chocolate', price: 0.99, type: 'optional' },
        { name: 'Oreo Pieces', price: 1.49, type: 'optional' },
        { name: 'Cherry on Top', price: 0.49, type: 'optional' },
        { name: 'Caramel Drizzle', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 209,
      name: 'Coleslaw',
      description: 'Fresh cabbage slaw with creamy dressing',
      price: 2.99,
      gst: 5,
      isVeg: true,
      category: 'Sides',
      image: 'https://images.unsplash.com/photo-1573403707491-38a4ea19edc1?w=400',
      variants: [
        { name: 'Small', price: 2.99 },
        { name: 'Medium', price: 4.49 },
        { name: 'Large', price: 5.99 },
        { name: 'Vinegar-based', price: 2.99 }
      ],
      addons: [
        { name: 'Extra Dressing', price: 0.99, type: 'optional' },
        { name: 'Apple Pieces', price: 1.49, type: 'optional' },
        { name: 'Raisins', price: 0.99, type: 'optional' },
        { name: 'Nuts', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 210,
      name: 'Combo Meal',
      description: 'Burger, fries, and drink combo',
      price: 12.99,
      gst: 5,
      isVeg: false,
      category: 'Combos',
      image: 'https://images.unsplash.com/photo-1734988353291-9ac67fa5997b?w=400',
      variants: [
        { name: 'Classic Burger Combo', price: 12.99 },
        { name: 'Chicken Burger Combo', price: 13.99 },
        { name: 'Veggie Burger Combo', price: 11.99 },
        { name: 'BBQ Burger Combo', price: 14.99 }
      ],
      addons: [
        { name: 'Upgrade to Large Fries', price: 1.99, type: 'optional' },
        { name: 'Upgrade to Large Drink', price: 1.49, type: 'optional' },
        { name: 'Add Onion Rings', price: 2.99, type: 'optional' },
        { name: 'Add Milkshake', price: 3.99, type: 'optional' }
      ]
    },
    {
      id: 211,
      name: 'Iced Tea',
      description: 'Refreshing iced tea with lemon',
      price: 2.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1599390719613-912787a6e65a?w=400',
      variants: [
        { name: 'Lemon', price: 2.99 },
        { name: 'Peach', price: 3.49 },
        { name: 'Raspberry', price: 3.49 },
        { name: 'Green Tea', price: 3.99 }
      ],
      addons: [
        { name: 'Extra Ice', price: 0.00, type: 'optional' },
        { name: 'Fresh Mint', price: 0.99, type: 'optional' },
        { name: 'Honey', price: 0.99, type: 'optional' },
        { name: 'Lemon Slice', price: 0.49, type: 'optional' }
      ]
    }
  ],

  // Spice Garden Menu (Indian)
  3: [
    {
      id: 301,
      name: 'Butter Chicken',
      description: 'Tender chicken in rich tomato and butter gravy',
      price: 13.99,
      gst: 5,
      isVeg: false,
      category: 'Curry',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
      variants: [
        { name: 'Regular', price: 13.99 },
        { name: 'Large', price: 17.99 },
        { name: 'Mild', price: 13.99 },
        { name: 'Extra Spicy', price: 13.99 }
      ],
      addons: [
        { name: 'Naan Bread (2 pcs)', price: 3.49, type: 'optional' },
        { name: 'Basmati Rice', price: 2.99, type: 'optional' },
        { name: 'Extra Chicken', price: 4.99, type: 'optional' },
        { name: 'Raita (Yogurt)', price: 2.49, type: 'optional' },
        { name: 'Papad (2 pcs)', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 302,
      name: 'Paneer Tikka Masala',
      description: 'Cottage cheese cubes in spiced tomato gravy',
      price: 12.99,
      gst: 5,
      isVeg: true,
      category: 'Curry',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400',
      variants: [
        { name: 'Regular', price: 12.99 },
        { name: 'Large', price: 16.99 },
        { name: 'Mild', price: 12.99 },
        { name: 'Extra Spicy', price: 12.99 }
      ],
      addons: [
        { name: 'Naan Bread (2 pcs)', price: 3.49, type: 'optional' },
        { name: 'Jeera Rice', price: 3.49, type: 'optional' },
        { name: 'Extra Paneer', price: 3.99, type: 'optional' },
        { name: 'Green Salad', price: 2.49, type: 'optional' },
        { name: 'Pickle', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 303,
      name: 'Dal Makhani',
      description: 'Black lentils slow-cooked with butter and cream',
      price: 9.99,
      gst: 5,
      isVeg: true,
      category: 'Dal',
      image: 'https://images.unsplash.com/photo-1586981114766-708f09a71e20?w=400',
      variants: [
        { name: 'Regular', price: 9.99 },
        { name: 'Large', price: 12.99 },
        { name: 'Extra Creamy', price: 10.99 },
        { name: 'Mild', price: 9.99 }
      ],
      addons: [
        { name: 'Butter Naan (2 pcs)', price: 3.99, type: 'optional' },
        { name: 'Steamed Rice', price: 2.99, type: 'optional' },
        { name: 'Extra Butter', price: 1.49, type: 'optional' },
        { name: 'Onion Salad', price: 1.99, type: 'optional' },
        { name: 'Lemon Wedge', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 304,
      name: 'Tadka Dal',
      description: 'Yellow lentils tempered with cumin and garlic',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Dal',
      image: 'https://images.unsplash.com/photo-1624243037263-01bb87a0a0c7?w=400',
      variants: [
        { name: 'Regular', price: 8.99 },
        { name: 'Large', price: 11.99 },
        { name: 'Extra Tadka', price: 9.99 },
        { name: 'Mild', price: 8.99 }
      ],
      addons: [
        { name: 'Roti (2 pcs)', price: 2.99, type: 'optional' },
        { name: 'Jeera Rice', price: 3.49, type: 'optional' },
        { name: 'Ghee Drizzle', price: 1.99, type: 'optional' },
        { name: 'Papad', price: 1.99, type: 'optional' },
        { name: 'Green Chili', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 305,
      name: 'Chicken Biryani',
      description: 'Aromatic rice with spiced chicken and herbs',
      price: 14.99,
      gst: 5,
      isVeg: false,
      category: 'Biryani',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
      variants: [
        { name: 'Regular', price: 14.99 },
        { name: 'Large', price: 18.99 },
        { name: 'Boneless', price: 16.99 },
        { name: 'Extra Spicy', price: 14.99 }
      ],
      addons: [
        { name: 'Raita', price: 2.49, type: 'optional' },
        { name: 'Curry Sauce', price: 3.49, type: 'optional' },
        { name: 'Boiled Egg', price: 1.99, type: 'optional' },
        { name: 'Extra Chicken', price: 4.99, type: 'optional' },
        { name: 'Onion Salad', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 306,
      name: 'Veg Biryani',
      description: 'Fragrant rice with mixed vegetables and spices',
      price: 11.99,
      gst: 5,
      isVeg: true,
      category: 'Biryani',
      image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=400',
      variants: [
        { name: 'Regular', price: 11.99 },
        { name: 'Large', price: 14.99 },
        { name: 'Paneer Biryani', price: 13.99 },
        { name: 'Mild', price: 11.99 }
      ],
      addons: [
        { name: 'Raita', price: 2.49, type: 'optional' },
        { name: 'Pickle', price: 1.49, type: 'optional' },
        { name: 'Papad', price: 1.99, type: 'optional' },
        { name: 'Extra Vegetables', price: 2.99, type: 'optional' },
        { name: 'Salan (Curry)', price: 3.49, type: 'optional' }
      ]
    },
    {
      id: 307,
      name: 'Tandoori Chicken',
      description: 'Clay oven roasted chicken with aromatic spices',
      price: 15.99,
      gst: 5,
      isVeg: false,
      category: 'Tandoor',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400',
      variants: [
        { name: 'Half (4 pcs)', price: 15.99 },
        { name: 'Full (8 pcs)', price: 26.99 },
        { name: 'Quarter (2 pcs)', price: 9.99 },
        { name: 'Boneless', price: 17.99 }
      ],
      addons: [
        { name: 'Mint Chutney', price: 1.49, type: 'optional' },
        { name: 'Naan Bread', price: 3.49, type: 'optional' },
        { name: 'Onion Rings', price: 1.99, type: 'optional' },
        { name: 'Green Salad', price: 2.49, type: 'optional' },
        { name: 'Lemon Wedge', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 308,
      name: 'Paneer Tikka',
      description: 'Marinated cottage cheese grilled in tandoor',
      price: 12.99,
      gst: 5,
      isVeg: true,
      category: 'Tandoor',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400',
      variants: [
        { name: 'Regular (8 pcs)', price: 12.99 },
        { name: 'Large (12 pcs)', price: 16.99 },
        { name: 'Achari Paneer', price: 13.99 },
        { name: 'Hariyali Paneer', price: 13.99 }
      ],
      addons: [
        { name: 'Mint Chutney', price: 1.49, type: 'optional' },
        { name: 'Tamarind Chutney', price: 1.49, type: 'optional' },
        { name: 'Onion Rings', price: 1.99, type: 'optional' },
        { name: 'Lemon', price: 0.49, type: 'optional' },
        { name: 'Extra Paneer (4 pcs)', price: 3.99, type: 'optional' }
      ]
    },
    {
      id: 309,
      name: 'Garlic Naan',
      description: 'Leavened bread with garlic and butter',
      price: 3.49,
      gst: 5,
      isVeg: true,
      category: 'Breads',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
      variants: [
        { name: 'Plain Naan (2 pcs)', price: 2.99 },
        { name: 'Garlic Naan (2 pcs)', price: 3.49 },
        { name: 'Butter Naan (2 pcs)', price: 3.99 },
        { name: 'Cheese Naan (2 pcs)', price: 4.99 }
      ],
      addons: [
        { name: 'Extra Garlic', price: 0.99, type: 'optional' },
        { name: 'Extra Butter', price: 0.99, type: 'optional' },
        { name: 'Cheese Stuffing', price: 1.99, type: 'optional' },
        { name: 'Chili Flakes', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 310,
      name: 'Gulab Jamun',
      description: 'Sweet dumplings in sugar syrup',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
      variants: [
        { name: '2 Pieces', price: 4.99 },
        { name: '4 Pieces', price: 7.99 },
        { name: '6 Pieces', price: 10.99 },
        { name: 'Warm', price: 4.99 }
      ],
      addons: [
        { name: 'Vanilla Ice Cream', price: 2.99, type: 'optional' },
        { name: 'Rabri', price: 3.49, type: 'optional' },
        { name: 'Extra Syrup', price: 0.99, type: 'optional' },
        { name: 'Pistachios', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 311,
      name: 'Mango Lassi',
      description: 'Yogurt-based mango smoothie',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400',
      variants: [
        { name: 'Regular', price: 4.99 },
        { name: 'Large', price: 6.99 },
        { name: 'Sweet Lassi', price: 3.99 },
        { name: 'Salted Lassi', price: 3.99 }
      ],
      addons: [
        { name: 'Extra Mango Pulp', price: 1.49, type: 'optional' },
        { name: 'Cardamom Powder', price: 0.49, type: 'optional' },
        { name: 'Rose Water', price: 0.99, type: 'optional' },
        { name: 'Saffron', price: 1.99, type: 'optional' }
      ]
    }
  ],

  // Tokyo Sushi Bar Menu
  4: [
    {
      id: 401,
      name: 'California Roll',
      description: 'Crab, avocado, and cucumber wrapped in rice and nori',
      price: 9.99,
      gst: 5,
      isVeg: false,
      category: 'Sushi Rolls',
      image: 'https://images.unsplash.com/photo-1696091811927-6b9552931f70?w=400',
      variants: [
        { name: '6 Pieces', price: 9.99 },
        { name: '8 Pieces', price: 12.99 },
        { name: '12 Pieces', price: 16.99 },
        { name: 'Spicy California', price: 10.99 }
      ],
      addons: [
        { name: 'Soy Sauce', price: 0.00, type: 'optional' },
        { name: 'Wasabi', price: 0.49, type: 'optional' },
        { name: 'Pickled Ginger', price: 0.49, type: 'optional' },
        { name: 'Spicy Mayo', price: 0.99, type: 'optional' },
        { name: 'Eel Sauce', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 402,
      name: 'Salmon Nigiri',
      description: 'Fresh salmon over pressed sushi rice',
      price: 11.99,
      gst: 5,
      isVeg: false,
      category: 'Nigiri',
      image: 'https://images.unsplash.com/photo-1680675228874-9b9963812b7c?w=400',
      variants: [
        { name: '4 Pieces', price: 11.99 },
        { name: '6 Pieces', price: 16.99 },
        { name: '8 Pieces', price: 21.99 },
        { name: 'Seared Salmon', price: 13.99 }
      ],
      addons: [
        { name: 'Extra Wasabi', price: 0.49, type: 'optional' },
        { name: 'Soy Sauce', price: 0.00, type: 'optional' },
        { name: 'Lemon Slice', price: 0.49, type: 'optional' },
        { name: 'Ponzu Sauce', price: 0.99, type: 'optional' },
        { name: 'Sesame Seeds', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 403,
      name: 'Spicy Tuna Roll',
      description: 'Tuna mixed with spicy mayo, cucumber, and scallions',
      price: 12.99,
      gst: 5,
      isVeg: false,
      category: 'Sushi Rolls',
      image: 'https://images.unsplash.com/photo-1556906918-c3071bd11598?w=400',
      variants: [
        { name: '6 Pieces', price: 12.99 },
        { name: '8 Pieces', price: 15.99 },
        { name: 'Extra Spicy', price: 13.99 },
        { name: 'Mild', price: 12.99 }
      ],
      addons: [
        { name: 'Tempura Flakes', price: 1.49, type: 'optional' },
        { name: 'Avocado', price: 1.99, type: 'optional' },
        { name: 'Extra Spicy Mayo', price: 0.99, type: 'optional' },
        { name: 'Tobiko (Fish Roe)', price: 2.49, type: 'optional' },
        { name: 'Scallions', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 404,
      name: 'Vegetable Roll',
      description: 'Cucumber, avocado, carrot, and asparagus',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Sushi Rolls',
      image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400',
      variants: [
        { name: '6 Pieces', price: 8.99 },
        { name: '8 Pieces', price: 11.99 },
        { name: 'With Tofu', price: 9.99 },
        { name: 'Brown Rice', price: 9.49 }
      ],
      addons: [
        { name: 'Avocado', price: 1.99, type: 'optional' },
        { name: 'Mango', price: 1.99, type: 'optional' },
        { name: 'Sesame Dressing', price: 0.99, type: 'optional' },
        { name: 'Extra Vegetables', price: 1.49, type: 'optional' },
        { name: 'Teriyaki Sauce', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 405,
      name: 'Dragon Roll',
      description: 'Shrimp tempura with eel and avocado on top',
      price: 16.99,
      gst: 5,
      isVeg: false,
      category: 'Specialty Rolls',
      image: 'https://images.unsplash.com/photo-1712192674556-4a89f20240c1?w=400',
      variants: [
        { name: '8 Pieces', price: 16.99 },
        { name: '10 Pieces', price: 20.99 },
        { name: 'With Salmon', price: 18.99 },
        { name: 'Spicy Dragon', price: 17.99 }
      ],
      addons: [
        { name: 'Eel Sauce', price: 0.99, type: 'optional' },
        { name: 'Spicy Mayo', price: 0.99, type: 'optional' },
        { name: 'Tempura Flakes', price: 1.49, type: 'optional' },
        { name: 'Tobiko', price: 2.49, type: 'optional' },
        { name: 'Extra Avocado', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 406,
      name: 'Rainbow Roll',
      description: 'California roll topped with assorted fresh fish',
      price: 18.99,
      gst: 5,
      isVeg: false,
      category: 'Specialty Rolls',
      image: 'https://images.unsplash.com/photo-1636425730652-ffdbada1ed4d?w=400',
      variants: [
        { name: '8 Pieces', price: 18.99 },
        { name: '10 Pieces', price: 22.99 },
        { name: 'Premium Fish', price: 24.99 },
        { name: 'Spicy Rainbow', price: 19.99 }
      ],
      addons: [
        { name: 'Extra Salmon', price: 3.99, type: 'optional' },
        { name: 'Extra Tuna', price: 4.49, type: 'optional' },
        { name: 'Ponzu Sauce', price: 0.99, type: 'optional' },
        { name: 'Wasabi Aioli', price: 0.99, type: 'optional' },
        { name: 'Microgreens', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 407,
      name: 'Edamame',
      description: 'Steamed soybeans with sea salt',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Appetizers',
      image: 'https://images.unsplash.com/photo-1602768201544-302a3bf80742?w=400',
      variants: [
        { name: 'Regular', price: 4.99 },
        { name: 'Large', price: 6.99 },
        { name: 'Spicy Garlic', price: 5.99 },
        { name: 'Truffle', price: 7.99 }
      ],
      addons: [
        { name: 'Extra Salt', price: 0.00, type: 'optional' },
        { name: 'Garlic Butter', price: 1.49, type: 'optional' },
        { name: 'Chili Flakes', price: 0.49, type: 'optional' },
        { name: 'Sesame Seeds', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 408,
      name: 'Miso Soup',
      description: 'Traditional Japanese soup with tofu and seaweed',
      price: 3.99,
      gst: 5,
      isVeg: true,
      category: 'Soups',
      image: 'https://images.unsplash.com/photo-1642517788054-57d0bc2d2e26?w=400',
      variants: [
        { name: 'Regular', price: 3.99 },
        { name: 'Large', price: 5.99 },
        { name: 'With Extra Tofu', price: 4.99 },
        { name: 'Spicy Miso', price: 4.49 }
      ],
      addons: [
        { name: 'Extra Tofu', price: 1.49, type: 'optional' },
        { name: 'Mushrooms', price: 1.99, type: 'optional' },
        { name: 'Scallions', price: 0.49, type: 'optional' },
        { name: 'Wakame Seaweed', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 409,
      name: 'Tempura Udon',
      description: 'Thick noodles in hot broth with tempura',
      price: 13.99,
      gst: 5,
      isVeg: false,
      category: 'Noodles',
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400',
      variants: [
        { name: 'Shrimp Tempura', price: 13.99 },
        { name: 'Vegetable Tempura', price: 11.99 },
        { name: 'Mixed Tempura', price: 14.99 },
        { name: 'Spicy', price: 14.49 }
      ],
      addons: [
        { name: 'Extra Tempura', price: 3.99, type: 'optional' },
        { name: 'Soft Boiled Egg', price: 1.99, type: 'optional' },
        { name: 'Fish Cake', price: 2.49, type: 'optional' },
        { name: 'Extra Noodles', price: 2.99, type: 'optional' },
        { name: 'Seaweed', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 410,
      name: 'Green Tea Ice Cream',
      description: 'Traditional Japanese matcha ice cream',
      price: 5.99,
      gst: 5,
      isVeg: true,
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400',
      variants: [
        { name: 'Single Scoop', price: 5.99 },
        { name: 'Double Scoop', price: 8.99 },
        { name: 'Red Bean Ice Cream', price: 5.99 },
        { name: 'Mochi Ice Cream (3 pcs)', price: 7.99 }
      ],
      addons: [
        { name: 'Mochi', price: 2.49, type: 'optional' },
        { name: 'Red Bean Paste', price: 1.99, type: 'optional' },
        { name: 'Matcha Powder', price: 0.99, type: 'optional' },
        { name: 'Wafer Cookie', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 411,
      name: 'Sake (Hot/Cold)',
      description: 'Traditional Japanese rice wine',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400',
      variants: [
        { name: 'Hot Sake (Small)', price: 8.99 },
        { name: 'Cold Sake (Small)', price: 9.99 },
        { name: 'Premium Sake', price: 14.99 },
        { name: 'Carafe', price: 24.99 }
      ],
      addons: [
        { name: 'Extra Cup', price: 0.00, type: 'optional' },
        { name: 'Ice', price: 0.00, type: 'optional' },
        { name: 'Plum Wine Mix', price: 2.99, type: 'optional' },
        { name: 'Sake Cup Set', price: 3.99, type: 'optional' }
      ]
    }
  ],

  // Sweet Treats Menu
  5: [
    {
      id: 501,
      name: 'Chocolate Fudge Cake',
      description: 'Rich chocolate cake with fudge frosting',
      price: 6.99,
      gst: 5,
      isVeg: true,
      category: 'Cakes',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      variants: [
        { name: 'Slice', price: 6.99 },
        { name: 'Half Cake', price: 24.99 },
        { name: 'Full Cake', price: 44.99 },
        { name: 'Double Chocolate', price: 7.99 }
      ],
      addons: [
        { name: 'Vanilla Ice Cream', price: 2.99, type: 'optional' },
        { name: 'Whipped Cream', price: 1.49, type: 'optional' },
        { name: 'Chocolate Sauce', price: 0.99, type: 'optional' },
        { name: 'Fresh Berries', price: 2.49, type: 'optional' },
        { name: 'Candles', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 502,
      name: 'Red Velvet Cake',
      description: 'Classic red velvet with cream cheese frosting',
      price: 7.49,
      gst: 5,
      isVeg: true,
      category: 'Cakes',
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400',
      variants: [
        { name: 'Slice', price: 7.49 },
        { name: 'Half Cake', price: 26.99 },
        { name: 'Full Cake', price: 48.99 },
        { name: 'Cupcake (1 pc)', price: 4.99 }
      ],
      addons: [
        { name: 'Extra Frosting', price: 1.99, type: 'optional' },
        { name: 'Edible Flowers', price: 2.99, type: 'optional' },
        { name: 'Strawberries', price: 2.49, type: 'optional' },
        { name: 'Vanilla Ice Cream', price: 2.99, type: 'optional' }
      ]
    },
    {
      id: 503,
      name: 'New York Cheesecake',
      description: 'Creamy cheesecake with graham cracker crust',
      price: 7.99,
      gst: 5,
      isVeg: true,
      category: 'Cakes',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
      variants: [
        { name: 'Plain Slice', price: 7.99 },
        { name: 'Strawberry Topping', price: 8.99 },
        { name: 'Blueberry Topping', price: 8.99 },
        { name: 'Caramel Topping', price: 8.99 }
      ],
      addons: [
        { name: 'Fresh Berries', price: 2.49, type: 'optional' },
        { name: 'Chocolate Sauce', price: 0.99, type: 'optional' },
        { name: 'Caramel Sauce', price: 0.99, type: 'optional' },
        { name: 'Whipped Cream', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 504,
      name: 'Chocolate Chip Cookies',
      description: 'Freshly baked cookies with chocolate chips',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Cookies',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400',
      variants: [
        { name: '3 Cookies', price: 4.99 },
        { name: '6 Cookies', price: 8.99 },
        { name: 'Dozen', price: 14.99 },
        { name: 'Double Chocolate', price: 5.49 }
      ],
      addons: [
        { name: 'Warm & Fresh', price: 0.99, type: 'optional' },
        { name: 'Milk (250ml)', price: 2.49, type: 'optional' },
        { name: 'Ice Cream Sandwich', price: 3.99, type: 'optional' },
        { name: 'Gift Box', price: 2.99, type: 'optional' }
      ]
    },
    {
      id: 505,
      name: 'Macarons',
      description: 'French almond meringue cookies in assorted flavors',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Cookies',
      image: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9db?w=400',
      variants: [
        { name: '4 Pieces', price: 8.99 },
        { name: '8 Pieces', price: 15.99 },
        { name: '12 Pieces', price: 22.99 },
        { name: 'Assorted Box (16 pcs)', price: 28.99 }
      ],
      addons: [
        { name: 'Gift Box', price: 2.99, type: 'optional' },
        { name: 'Ribbon', price: 0.99, type: 'optional' },
        { name: 'Custom Message Card', price: 1.49, type: 'optional' },
        { name: 'Gold Leaf', price: 3.99, type: 'optional' }
      ]
    },
    {
      id: 506,
      name: 'Croissant',
      description: 'Buttery, flaky French pastry',
      price: 3.99,
      gst: 5,
      isVeg: true,
      category: 'Pastries',
      image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=400',
      variants: [
        { name: 'Plain', price: 3.99 },
        { name: 'Chocolate', price: 4.99 },
        { name: 'Almond', price: 4.99 },
        { name: 'Ham & Cheese', price: 5.99 }
      ],
      addons: [
        { name: 'Butter', price: 0.49, type: 'optional' },
        { name: 'Jam', price: 0.99, type: 'optional' },
        { name: 'Nutella', price: 1.49, type: 'optional' },
        { name: 'Fresh Warm', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 507,
      name: 'Fruit Tart',
      description: 'Pastry shell with custard and fresh seasonal fruits',
      price: 6.49,
      gst: 5,
      isVeg: true,
      category: 'Pastries',
      image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400',
      variants: [
        { name: 'Individual', price: 6.49 },
        { name: 'Large (Serves 4)', price: 22.99 },
        { name: 'Berry Tart', price: 7.49 },
        { name: 'Chocolate Ganache Tart', price: 7.99 }
      ],
      addons: [
        { name: 'Extra Berries', price: 2.49, type: 'optional' },
        { name: 'Whipped Cream', price: 1.49, type: 'optional' },
        { name: 'Mint Garnish', price: 0.49, type: 'optional' },
        { name: 'Powdered Sugar', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 508,
      name: 'Cupcakes',
      description: 'Moist cupcakes with buttercream frosting',
      price: 4.49,
      gst: 5,
      isVeg: true,
      category: 'Cupcakes',
      image: 'https://images.unsplash.com/photo-1426869884541-df7117556757?w=400',
      variants: [
        { name: 'Vanilla (1 pc)', price: 4.49 },
        { name: 'Chocolate (1 pc)', price: 4.49 },
        { name: 'Red Velvet (1 pc)', price: 4.99 },
        { name: 'Assorted (6 pcs)', price: 24.99 }
      ],
      addons: [
        { name: 'Sprinkles', price: 0.49, type: 'optional' },
        { name: 'Edible Glitter', price: 0.99, type: 'optional' },
        { name: 'Custom Topper', price: 2.49, type: 'optional' },
        { name: 'Extra Frosting', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 509,
      name: 'Brownie',
      description: 'Fudgy chocolate brownie',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Brownies',
      image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400',
      variants: [
        { name: 'Classic', price: 4.99 },
        { name: 'Walnut', price: 5.49 },
        { name: 'Cheesecake Swirl', price: 5.99 },
        { name: 'Warm with Ice Cream', price: 7.99 }
      ],
      addons: [
        { name: 'Vanilla Ice Cream', price: 2.99, type: 'optional' },
        { name: 'Chocolate Sauce', price: 0.99, type: 'optional' },
        { name: 'Caramel Sauce', price: 0.99, type: 'optional' },
        { name: 'Nuts', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 510,
      name: 'Iced Coffee',
      description: 'Cold brew coffee over ice',
      price: 4.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
      variants: [
        { name: 'Regular', price: 4.99 },
        { name: 'Large', price: 5.99 },
        { name: 'Vanilla', price: 5.49 },
        { name: 'Caramel', price: 5.49 }
      ],
      addons: [
        { name: 'Extra Shot', price: 1.49, type: 'optional' },
        { name: 'Oat Milk', price: 0.99, type: 'optional' },
        { name: 'Almond Milk', price: 0.99, type: 'optional' },
        { name: 'Whipped Cream', price: 1.49, type: 'optional' }
      ]
    },
    {
      id: 511,
      name: 'Hot Chocolate',
      description: 'Rich hot chocolate with marshmallows',
      price: 4.49,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=400',
      variants: [
        { name: 'Regular', price: 4.49 },
        { name: 'Large', price: 5.99 },
        { name: 'Dark Chocolate', price: 5.49 },
        { name: 'White Chocolate', price: 5.49 }
      ],
      addons: [
        { name: 'Marshmallows', price: 0.99, type: 'optional' },
        { name: 'Whipped Cream', price: 1.49, type: 'optional' },
        { name: 'Chocolate Shavings', price: 0.99, type: 'optional' },
        { name: 'Caramel Drizzle', price: 0.99, type: 'optional' }
      ]
    }
  ],

  // Mediterranean Delights Menu
  6: [
    {
      id: 601,
      name: 'Chicken Shawarma',
      description: 'Marinated chicken with tahini and vegetables in pita',
      price: 10.99,
      gst: 5,
      isVeg: false,
      category: 'Wraps',
      image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400',
      variants: [
        { name: 'Regular Wrap', price: 10.99 },
        { name: 'Large Wrap', price: 13.99 },
        { name: 'Platter with Rice', price: 14.99 },
        { name: 'Double Meat', price: 14.99 }
      ],
      addons: [
        { name: 'Extra Chicken', price: 4.99, type: 'optional' },
        { name: 'Hummus', price: 1.99, type: 'optional' },
        { name: 'Tahini Sauce', price: 0.99, type: 'optional' },
        { name: 'Pickles', price: 0.49, type: 'optional' },
        { name: 'Hot Sauce', price: 0.49, type: 'optional' }
      ]
    },
    {
      id: 602,
      name: 'Falafel Wrap',
      description: 'Crispy chickpea fritters with tahini and fresh vegetables',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Wraps',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
      variants: [
        { name: 'Regular Wrap', price: 8.99 },
        { name: 'Large Wrap', price: 11.99 },
        { name: 'Platter', price: 12.99 },
        { name: 'Extra Falafel', price: 10.99 }
      ],
      addons: [
        { name: 'Extra Falafel (3 pcs)', price: 2.99, type: 'optional' },
        { name: 'Hummus', price: 1.99, type: 'optional' },
        { name: 'Baba Ganoush', price: 2.49, type: 'optional' },
        { name: 'Tahini', price: 0.99, type: 'optional' },
        { name: 'Pickled Turnips', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 603,
      name: 'Lamb Gyro',
      description: 'Spiced lamb with tzatziki sauce in warm pita',
      price: 12.99,
      gst: 5,
      isVeg: false,
      category: 'Wraps',
      image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',
      variants: [
        { name: 'Regular Wrap', price: 12.99 },
        { name: 'Large Wrap', price: 15.99 },
        { name: 'Platter', price: 17.99 },
        { name: 'Mixed Lamb & Chicken', price: 13.99 }
      ],
      addons: [
        { name: 'Extra Lamb', price: 5.99, type: 'optional' },
        { name: 'Feta Cheese', price: 2.49, type: 'optional' },
        { name: 'Extra Tzatziki', price: 1.49, type: 'optional' },
        { name: 'Grilled Vegetables', price: 2.99, type: 'optional' },
        { name: 'Olives', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 604,
      name: 'Hummus Bowl',
      description: 'Creamy chickpea dip with olive oil and pita bread',
      price: 7.99,
      gst: 5,
      isVeg: true,
      category: 'Bowls',
      image: 'https://images.unsplash.com/photo-1676300185983-b0ce7a19c309?w=400',
      variants: [
        { name: 'Classic', price: 7.99 },
        { name: 'With Chicken', price: 11.99 },
        { name: 'With Lamb', price: 13.99 },
        { name: 'With Falafel', price: 10.99 }
      ],
      addons: [
        { name: 'Extra Pita', price: 1.99, type: 'optional' },
        { name: 'Pine Nuts', price: 2.49, type: 'optional' },
        { name: 'Paprika', price: 0.49, type: 'optional' },
        { name: 'Olive Oil Drizzle', price: 0.99, type: 'optional' },
        { name: 'Vegetables', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 605,
      name: 'Greek Salad',
      description: 'Fresh vegetables with feta cheese and olives',
      price: 9.99,
      gst: 5,
      isVeg: true,
      category: 'Salads',
      image: 'https://images.unsplash.com/photo-1580013759032-c96505e24c1f?w=400',
      variants: [
        { name: 'Regular', price: 9.99 },
        { name: 'Large', price: 12.99 },
        { name: 'With Grilled Chicken', price: 13.99 },
        { name: 'With Shrimp', price: 15.99 }
      ],
      addons: [
        { name: 'Extra Feta', price: 2.49, type: 'optional' },
        { name: 'Grilled Chicken', price: 4.99, type: 'optional' },
        { name: 'Olives', price: 1.99, type: 'optional' },
        { name: 'Pita Bread', price: 1.99, type: 'optional' },
        { name: 'Extra Dressing', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 606,
      name: 'Tabbouleh',
      description: 'Parsley salad with bulgur, tomatoes, and lemon',
      price: 7.99,
      gst: 5,
      isVeg: true,
      category: 'Salads',
      image: 'https://images.unsplash.com/photo-1608877907149-a206d75ba011?w=400',
      variants: [
        { name: 'Small', price: 7.99 },
        { name: 'Medium', price: 10.99 },
        { name: 'Large', price: 13.99 },
        { name: 'Extra Lemony', price: 7.99 }
      ],
      addons: [
        { name: 'Extra Parsley', price: 0.99, type: 'optional' },
        { name: 'Extra Bulgur', price: 1.49, type: 'optional' },
        { name: 'Lemon Wedges', price: 0.49, type: 'optional' },
        { name: 'Mint', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 607,
      name: 'Baklava',
      description: 'Layered pastry with nuts and honey',
      price: 5.99,
      gst: 5,
      isVeg: true,
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1598110750624-207050c4f28c?w=400',
      variants: [
        { name: '2 Pieces', price: 5.99 },
        { name: '4 Pieces', price: 10.99 },
        { name: '6 Pieces', price: 14.99 },
        { name: 'Pistachio Baklava', price: 6.99 }
      ],
      addons: [
        { name: 'Extra Honey', price: 0.99, type: 'optional' },
        { name: 'Vanilla Ice Cream', price: 2.99, type: 'optional' },
        { name: 'Pistachios', price: 1.49, type: 'optional' },
        { name: 'Rose Water', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 608,
      name: 'Dolma',
      description: 'Stuffed grape leaves with rice and herbs',
      price: 6.99,
      gst: 5,
      isVeg: true,
      category: 'Appetizers',
      image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400',
      variants: [
        { name: '4 Pieces', price: 6.99 },
        { name: '8 Pieces', price: 11.99 },
        { name: '12 Pieces', price: 15.99 },
        { name: 'With Meat', price: 8.99 }
      ],
      addons: [
        { name: 'Yogurt Sauce', price: 1.49, type: 'optional' },
        { name: 'Lemon', price: 0.49, type: 'optional' },
        { name: 'Olive Oil', price: 0.99, type: 'optional' },
        { name: 'Warm', price: 0.99, type: 'optional' }
      ]
    },
    {
      id: 609,
      name: 'Spanakopita',
      description: 'Spinach and feta cheese in phyllo pastry',
      price: 8.99,
      gst: 5,
      isVeg: true,
      category: 'Appetizers',
      image: 'https://images.unsplash.com/photo-1530648672449-81f6c723e2f1?w=400',
      variants: [
        { name: '2 Pieces', price: 8.99 },
        { name: '4 Pieces', price: 15.99 },
        { name: 'Large Triangle', price: 9.99 },
        { name: 'Pie (Serves 4)', price: 22.99 }
      ],
      addons: [
        { name: 'Tzatziki Sauce', price: 1.49, type: 'optional' },
        { name: 'Extra Feta', price: 2.49, type: 'optional' },
        { name: 'Lemon Wedge', price: 0.49, type: 'optional' },
        { name: 'Greek Salad Side', price: 4.99, type: 'optional' }
      ]
    },
    {
      id: 610,
      name: 'Turkish Coffee',
      description: 'Traditional strong coffee with foam',
      price: 3.99,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400',
      variants: [
        { name: 'Regular', price: 3.99 },
        { name: 'Sweet', price: 3.99 },
        { name: 'Medium Sweet', price: 3.99 },
        { name: 'No Sugar', price: 3.99 }
      ],
      addons: [
        { name: 'Turkish Delight', price: 2.49, type: 'optional' },
        { name: 'Cardamom', price: 0.99, type: 'optional' },
        { name: 'Extra Shot', price: 1.49, type: 'optional' },
        { name: 'Date Cookie', price: 1.99, type: 'optional' }
      ]
    },
    {
      id: 611,
      name: 'Mint Lemonade',
      description: 'Fresh lemonade with mint leaves',
      price: 4.49,
      gst: 5,
      isVeg: true,
      category: 'Beverages',
      image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f45?w=400',
      variants: [
        { name: 'Regular', price: 4.49 },
        { name: 'Large', price: 5.99 },
        { name: 'Extra Minty', price: 4.49 },
        { name: 'Sparkling', price: 5.49 }
      ],
      addons: [
        { name: 'Extra Mint', price: 0.99, type: 'optional' },
        { name: 'Extra Ice', price: 0.00, type: 'optional' },
        { name: 'Honey', price: 0.99, type: 'optional' },
        { name: 'Fresh Berries', price: 1.99, type: 'optional' }
      ]
    }
  ]
};
