import './Cart.css'
import {useState} from 'react'

function Cart({ cartItems, setShowCart, removeFromCart }){
    const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    
    return(
             
        <div className="cart-modal-overlay" onClick={() => setShowCart(false)}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>My Cart</h2>
          <button className="close-btn" onClick={() => setShowCart(false)}>×</button>
        </div>

        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <p className="name">{item.name}</p>
                <p className="size">{item.size || "Small"}</p>
                <p>Quantity:</p>
                <div className="quantity-control">
                  
                  <span>{item.quantity}</span>
                  
                </div>
              </div>
              <div className="cart-item-price">
                <p>${item.price}</p>
                <button onClick={()=> removeFromCart(item)} className="delete-btn">X</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <div className="subtotal">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <button className="checkout-btn">CHECKOUT</button>
        </div>  
      </div>
    </div>
  
    )
}

export default Cart;