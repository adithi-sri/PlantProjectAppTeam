import logo from './logo.svg';
import './App.css';
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Shop from './pages/Shop'
import Product from './pages/Product';
import Cart from './pages/Cart'; 
import About from './pages/About'
import {useState} from 'react';
function App() {
  const path = window.location.pathname;
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState([]); 
  const toggleCart = () => {
    setShowCart(prev => !prev);
  };
  const removeFromCart = (itemToRemove) => {
    setCartItems(prevItems =>
      prevItems.filter(item => item.id !== itemToRemove.id)
    );
  };

  
  
  const handleAddToCart = (item, quantity) => {
    const existing = cartItems.find(i => i.id === item.id);
    if (existing) {
      const updatedCart = cartItems.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
      );
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...item, quantity }]);
    }
  };
  return (
    <>

    <div className = "body">
    <NavBar toggleCart = {toggleCart} cartItems = {cartItems}/>
    
    {path === '/' || path === '/shop' ? (
      <>
        <Hero value = {"Shop   | "}/>
        <Shop />
      </>
      ) : null}
    {path === '/about' ? (
      <>
      <Hero value = {"About Us"}/>
      <About/>
      <Cart cartItems={cartItems} setShowCart={setShowCart} removeFromCart = {removeFromCart}/>
      </>
    ) : null}
      {path === '/product' ? (
        <>
        <Hero value = {"Plant  | "}/>
        <Product onAddToCart={handleAddToCart}/>
        </>
      ) : null}
    {showCart && <Cart cartItems={cartItems} setShowCart={setShowCart} removeFromCart = {removeFromCart}/>}
    <Footer/>
    
    </div>
    </>
    
  )
}

export default App;
