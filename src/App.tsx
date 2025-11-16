import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './components/Splash';
import Auth from './components/Auth';
import WelcomeToast from './components/WelcomeToast';
import Home from './components/Home';
import RestaurantPage from './components/RestaurantPage';
import RestaurantList from './components/RestaurantList';
import Favorites from './components/Favorites';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import OrderTracking from './components/OrderTracking';
import OrderHistory from './components/OrderHistory';
import MorePage from './components/MorePage';
import Finances from './components/Finances';
import PlaceholderPage from './components/PlaceholderPage';
import CartDrawer from './components/CartDrawer';
import AddressManager from './components/AddressManager';
import Profile from './components/Profile';
import PaymentMethods from './components/PaymentMethods';
import ChangePassword from './components/ChangePassword';
import NotificationSettings from './components/NotificationSettings';
import OffersRewards from './components/OffersRewards';
import Settings from './components/Settings';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [welcomeData, setWelcomeData] = useState({ isNewUser: false, userName: '' });

  useEffect(() => {
    // Check if user is authenticated
    const auth = localStorage.getItem('isAuthenticated');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }

    // Hide splash after 2 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (isNewUser: boolean, userName?: string) => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    
    // Show welcome toast
    setWelcomeData({ isNewUser, userName: userName || '' });
    setShowWelcome(true);
    
    // Hide after 1.5 seconds
    setTimeout(() => {
      setShowWelcome(false);
    }, 1500);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  const addToCart = (item: any) => {
    const existingItemIndex = cartItems.findIndex(
      (cartItem) => 
        cartItem.id === item.id && 
        JSON.stringify(cartItem.selectedAddons) === JSON.stringify(item.selectedAddons)
    );

    let updatedCart;
    if (existingItemIndex > -1) {
      updatedCart = [...cartItems];
      updatedCart[existingItemIndex].quantity += item.quantity;
    } else {
      updatedCart = [...cartItems, { ...item, cartId: Date.now() }];
    }

    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setIsCartOpen(true);
  };

  const updateCartItem = (cartId: number, quantity: number) => {
    if (quantity === 0) {
      const updatedCart = cartItems.filter(item => item.cartId !== cartId);
      setCartItems(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } else {
      const updatedCart = cartItems.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      );
      setCartItems(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  if (showSplash) {
    return <Splash />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#F9FAFB]">
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/home" replace />
              ) : (
                <Auth onAuth={handleLogin} />
              )
            }
          />
          <Route
            path="/home"
            element={
              isAuthenticated ? (
                <Home 
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onLogout={handleLogout}
                  onOpenCart={() => setIsCartOpen(true)}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/restaurant/:id"
            element={
              isAuthenticated ? (
                <RestaurantPage
                  onAddToCart={addToCart}
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onOpenCart={() => setIsCartOpen(true)}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/restaurants"
            element={
              isAuthenticated ? (
                <RestaurantList
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/favorites"
            element={
              isAuthenticated ? (
                <Favorites
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onAddToCart={addToCart}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/checkout"
            element={
              isAuthenticated ? (
                <Checkout cartItems={cartItems} onClearCart={clearCart} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/order-confirmation/:orderId"
            element={
              isAuthenticated ? (
                <OrderConfirmation />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/order-tracking/:orderId"
            element={
              isAuthenticated ? (
                <OrderTracking />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/orders"
            element={
              isAuthenticated ? (
                <OrderHistory onLogout={handleLogout} cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/more"
            element={
              isAuthenticated ? (
                <MorePage onLogout={handleLogout} cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/menu"
            element={
              isAuthenticated ? (
                <Navigate to="/home" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/finances"
            element={
              isAuthenticated ? (
                <Finances cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          {/* More Menu Sub-routes */}
          <Route
            path="/profile"
            element={
              isAuthenticated ? (
                <Profile />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/addresses"
            element={
              isAuthenticated ? (
                <AddressManager />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/payments"
            element={
              isAuthenticated ? (
                <PaymentMethods />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/notifications"
            element={
              isAuthenticated ? (
                <NotificationSettings />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/offers"
            element={
              isAuthenticated ? (
                <OffersRewards />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/settings"
            element={
              isAuthenticated ? (
                <Settings />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/change-password"
            element={
              isAuthenticated ? (
                <ChangePassword />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/help"
            element={
              isAuthenticated ? (
                <PlaceholderPage 
                  title="Help Center" 
                  description="FAQs and support guides"
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/terms"
            element={
              isAuthenticated ? (
                <PlaceholderPage 
                  title="Terms & Conditions" 
                  description="Legal information and usage terms"
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/privacy"
            element={
              isAuthenticated ? (
                <PlaceholderPage 
                  title="Privacy Policy" 
                  description="How we protect your data"
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/placeholder"
            element={
              isAuthenticated ? (
                <PlaceholderPage 
                  title="Coming Soon"
                  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

        {isAuthenticated && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={updateCartItem}
          />
        )}

        {showWelcome && (
          <WelcomeToast
            isVisible={showWelcome}
            isNewUser={welcomeData.isNewUser}
            userName={welcomeData.userName}
          />
        )}
      </div>
    </Router>
  );
}