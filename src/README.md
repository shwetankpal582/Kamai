# TakeFood - Food Ordering WebApp

A modern, mobile-first food ordering web application inspired by TakeApp and Swiggy. Built with React, TypeScript, and Tailwind CSS.

## Features

### Customer Features
- **User Authentication**: Login and Registration with role toggle UI
- **Restaurant Browsing**: Browse restaurants by categories with search functionality
- **Restaurant Menu**: View detailed menu with vegetarian/non-vegetarian indicators
- **Customization**: Select variants (sizes) and add-ons with real-time price updates
- **Shopping Cart**: Manage cart items with quantity adjustments and GST breakdown
- **Checkout**: Multiple payment methods and delivery address management
- **Order Tracking**: Real-time order tracking with visual timeline
- **Order History**: View past orders with detailed breakdowns

### Design System
- **Primary Color**: #00A884 (TakeApp green)
- **Accent Color**: #FF8C42 (Orange)
- **Background**: #F9FAFB
- **Text Primary**: #1A1A1A
- **Text Secondary**: #4F4F4F
- **Card Background**: #FFFFFF with soft shadows

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Desktop Adaptive**: Beautiful desktop layout with sidebar navigation
- **WhatsApp Web-like**: Embedded app feel for mini-app experiences

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- React Router DOM
- Framer Motion (Motion)
- Lucide React (Icons)
- Shadcn/ui Components

## Project Structure

```
/
├── components/
│   ├── ui/              # Shadcn UI components
│   ├── Splash.tsx       # Splash screen
│   ├── Login.tsx        # Login screen
│   ├── Register.tsx     # Registration screen
│   ├── Home.tsx         # Home page with restaurant listings
│   ├── RestaurantPage.tsx    # Restaurant menu page
│   ├── RestaurantCard.tsx    # Restaurant card component
│   ├── DishCard.tsx          # Dish card component
│   ├── AddOnModal.tsx        # Add-on selection modal
│   ├── CartDrawer.tsx        # Shopping cart drawer
│   ├── Checkout.tsx          # Checkout page
│   ├── OrderConfirmation.tsx # Order confirmation
│   ├── OrderTracking.tsx     # Order tracking timeline
│   └── OrderHistory.tsx      # Order history page
├── data/
│   └── mockData.ts      # Mock restaurant and menu data
├── styles/
│   └── globals.css      # Global styles
└── App.tsx              # Main app component with routing

## Key Features Implemented

### 1. Onboarding Flow
- Splash screen with animated logo
- Login and registration forms
- Role toggle UI for restaurant owners

### 2. Home Page
- Sticky search bar
- Horizontal scrollable category chips
- Restaurant cards with ratings, delivery time, and offers
- Skeleton loaders for better UX
- Open/Closed status badges

### 3. Restaurant Page
- Restaurant banner and info
- Sticky category tabs
- Dish cards with veg/non-veg indicators
- GST and delivery fee information
- Add-on modal with variant and add-on selection

### 4. Cart System
- Slide-in cart drawer
- Items grouped by restaurant
- Quantity controls
- GST breakdown
- Dynamic total calculation

### 5. Checkout Flow
- Delivery address card
- Order summary
- Payment method selection
- Bill details with GST breakdown

### 6. Order Tracking
- Vertical timeline with progress indicator
- Real-time status updates
- Animated transitions
- Delivery partner information

### 7. Order History
- Expandable order cards
- Order status badges
- Bill details
- Reorder functionality

## Usage

The app uses localStorage to persist authentication state and cart items. All data is mock data for demonstration purposes.

### Default Flow
1. Start at splash screen
2. Login or register (any credentials work)
3. Browse restaurants on home page
4. Select a restaurant to view menu
5. Add items to cart with customizations
6. Proceed to checkout
7. Place order
8. Track order in real-time
9. View order history

## Design Principles

- **Minimal & Clean**: TakeApp-inspired minimal design
- **Fast & Snappy**: Smooth animations and transitions
- **Mobile-First**: Optimized for mobile with desktop scaling
- **Consistent Spacing**: 8/12/16px spacing system
- **Soft Shadows**: Subtle elevation for cards
- **Bold Typography**: Clear hierarchy with proper font weights

## Components Used

### Shadcn Components
- Button
- Input
- Skeleton
- Card (implicit styling)

### Custom Components
- RestaurantCard
- DishCard
- AddOnModal
- CartDrawer
- All page components

## Color Usage

- Primary actions: #00A884
- Accent/Offers: #FF8C42
- Success: Green shades
- Error: Red shades
- Neutral: Gray scale from #1A1A1A to #F9FAFB

## Animations

- Splash screen logo animation
- Page transitions
- Modal slide-ins
- Progress line animations
- Micro-interactions on buttons

## Future Enhancements

- Real backend integration
- User profile management
- Restaurant owner portal
- Real-time order updates via WebSocket
- Push notifications
- Social authentication
- Rating and reviews
- Favorites/Bookmarks
- Address management
- Coupon system
- Advanced search and filters
```

This is a demonstration project showcasing modern web app design and development practices.
