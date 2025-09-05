import './NavBar.css'
import searchIcon from '../assets/image-search.png'
import cart from '../assets/image-cart.png'
import Cart from '../pages/Cart'
function NavBar({toggleCart, cartItems}){
    return(
        <>
        <div className="topbar">
                <p>FREE SHIPPING ON ALL FULL SUN PLANTS! FEB. 25–28.</p>
                <div className="topbar-right">
                    <span>USD</span>
                    <strong>Support</strong>
                </div>
        </div>
        <nav className="navbar">
            <div className="navbar_left">
                <a href="/" className="logo">
                <span className="logoGreen">Green</span>
                <span className = "logoThumb">Thumb</span></a>
            </div>
            <div className="navbar_center">
                <a href="#about" onClick={() => window.location.href = `/about`}>About Us</a>
                <a href="#products" onClick={() => window.location.href = `/`}>Products</a>
                <a href="#contact">Contact</a>
                
            </div>
            <div className="navbar_right">
                <input type="text" className="search-bar" placeholder="Search"></input>
                <button className="search-btn"><img src = {searchIcon}  style={{ width: '16px', height: '16px' }}></img></button>
                <button className = "search-btn">
                    <img onClick={toggleCart} src= {cart} style={{ width: '16px', height: '16px' }}></img>
                    <span className = "cartNumber">{cartItems.length}</span>
                </button>
                
            </div>
        </nav>
        </>
    )
    
    
}
export default NavBar