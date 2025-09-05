//import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Product.css';

function Product({onAddToCart}) {
  const [plant, setPlant] = useState(false);
  const queryParams = new URLSearchParams(window.location.search);
const id = queryParams.get("id");
const [quantity, setQuantity] = useState(1);
const[showPlantCare, setShowPlantCare] = useState(false);
  
  const increaseQty = () => {
    setQuantity(prev => prev + 1);
  };

  const handleAddToCart = () => {
    if (plant && onAddToCart) {
        onAddToCart({
        id: plant.id,
        name: plant.common_name,
        price: 350,
        image: plant.default_image?.thumbnail
      }, quantity);
    }
  };
  const decreaseQty = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };
useEffect(() => {
  const fetchPlant = async () => {
    const response = await fetch(`https://perenual.com/api/species/details/${id}?key=sk-dC9t68b8da3f9606912196`);
    const data = await response.json();
    setPlant(data);
  };
  fetchPlant();
}, [id]);
    
console.log(plant);

  if (!plant) return <p>Loading...</p>;
  
  return (
    <div className="plantCard">
      <h1 className = "plantTitle">{plant.common_name}</h1>
      <img className = "plantImage" src={plant.default_image?.medium_url} alt={plant.common_name} />
      <div className = "attributes">
      <p><strong>Price:</strong> $350</p>
      {plant.description ? (
      <p><strong>Description:</strong> {plant.description}</p>
    ) : (
      <p><strong>Description:</strong> Not available.</p>
    )}
      

    <div className="purchase-section">
    <button onClick={handleAddToCart} className="addToCart">ADD TO CART</button>
    <div class="quantity">
      <button onClick= {decreaseQty} className="qty-btn">−</button>
      <span class="qty-value">{quantity}</span>
      <button onClick={increaseQty}className="qty-btn">+</button>
    </div>
  </div>

  <p className="shipping-note">Free standard shipping</p>
  </div>


  <div className = "care-section">
  <button className="dropdown-toggle" onClick={() => setShowPlantCare(!showPlantCare)}>
    {showPlantCare ? '▼' : '►'} Plant Care</button>
    {showPlantCare && (
             <ul className="dropdown-options">
                
               
                    <div key={plant.id}>
                    Watering:
                        <li key={plant.id}>
                            {plant.watering}
                        </li>
                    </div>
                    <div key={plant.id}>
                    Sunlight:
                        <li key={plant.id}>
                            {plant.sunlight}
                        </li>
                    </div>
                    <div key={plant.id}>
                    Soil and Fertilizing:
                        <li key={plant.id}>
                            {plant.watering}
                        </li>
                    </div>
                    <div key={plant.id}>
                    Humidity:
                        <li key={plant.id}>
                            {plant.humidity}
                        </li>
                    </div>
                    <div key={plant.id}>
                    Toxicity:
                        <li key={plant.id}>
                            {plant.toxicity}
                        </li>
                    </div>
                    <div key={plant.id}>
                    Benefits:
                        <li key={plant.id}>
                            {plant.benefits}
                        </li>
                    </div>
                
             </ul>)}
    </div>
  </div>
  );



}

export default Product;
