 import './Shop.css'
//  sk-dC9t68b8da3f9606912196

 import { useState } from 'react';
 import {useEffect} from 'react';
 
 function Shop({onBuy}) {
   const [showIndoor, setShowIndoor] = useState(false);
    const[showOutdoor, setShowOutdoor] = useState(false);
    const[showSun, setShowSun] = useState(false);
    const [showPrice, setShowPrice] = useState(false); 
    const[plants, setPlants] = useState([]);
    const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const[indoorPlants,setIndoorPlants] = useState([]);
  const[outdoorPlants,setOutdoorPlants] = useState([]);


    useEffect(() => {
        async function fetchData () {
            try {
                const res = await fetch('https://www.perenual.com/api/v2/species-list?key=sk-dC9t68b8da3f9606912196');
                if (!res.ok) throw new Error(`Error: ${res.status}`);
                const json = await res.json();
                setPlants(json.data || []);
                setIndoorPlants(json.data.filter(p => p.indoor === 1));
                setOutdoorPlants(json.data.filter(p => p.indoor === 0));
              } catch (err) {
                setError(err.message);
              } finally {
                setLoading(false);
              }
        }
        fetchData();
    }, []
    );
    // useEffect(() => {
    //     async function fetchIndoorPlants() {
    //       try {
    //         const res = await fetch(
    //           'https://www.perenual.com/api/v2/species-list?key=sk-dC9t68b8da3f9606912196&indoor=1'
    //         );
    //         if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    //         const json = await res.json();
    //         setIndoorPlants(json.data || []);
    //       } catch (err) {
    //         console.error(err);
    //       }
    //     }
    //     fetchIndoorPlants();
    //   }, []);
    //   useEffect(() => {
    //     async function fetchOutdoorPlants() {
    //       try {
    //         const res = await fetch(
    //           'https://www.perenual.com/api/v2/species-list?key=sk-dC9t68b8da3f9606912196&indoor=0'
    //         );
    //         if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    //         const json = await res.json();
    //         setOutdoorPlants(json.data || []);
    //       } catch (err) {
    //         console.error(err);
    //       }
    //     }
    //     fetchOutdoorPlants();
    //   }, []);
    console.log(plants);
    console.log(indoorPlants);
   return (
     <div className="shopPage">
       
       <aside className="sidebar">
         <h3>All Categories</h3>
 
         <div className="dropdown-section">
           <button className="dropdown-toggle" onClick={() => setShowIndoor(!showIndoor)}>
             {showIndoor ? '▼' : '►'} Indoor Plants
           </button>
           {showIndoor && (
             <ul className="dropdown-options">
                
               {indoorPlants.map((plant) => (
                    <div key={plant.id}>
                        <li key={plant.id}>
                            {plant.scientific_name}
                        </li>
                    </div>
                ))}
             </ul>
           )}
           <button className="dropdown-toggle" onClick={() => setShowOutdoor(!showOutdoor)}>
             {showOutdoor ? '▼' : '►'} Outdoor Plants
           </button>
           {showOutdoor && (
             <ul className="dropdown-options">
               {outdoorPlants.map((plant) => (
                    <div key={plant.id}>
                        <li key={plant.id}>
                            {plant.scientific_name}
                        </li>
                    </div>
                ))}
             </ul>
           )}
           <button className="dropdown-toggle" onClick={() => setShowSun(!showSun)}>
             {showSun ? '▼' : '►'} Sun Requirements
           </button>
           {showSun && (
             <ul className="dropdown-options">
               <li>Light</li>
             </ul>
           )}
           <div className="dropdown-section">
          <button className="dropdown-toggle" onClick={() => setShowPrice(!showPrice)}>
            {showPrice ? '▼' : '►'} Price
          </button>
          {showPrice && (
            <ul className="dropdown-options">
              <li>$0 - $25</li>
              <li>$25 - $50</li>
              <li>$50+</li>
            </ul>
          )}
          <p className = 'bullets'>Include</p>
            <li>Planter</li>
            <li>Flowers</li>
            <li>Care</li>
            <li>Heat Pack</li>
        </div>
         </div>
       </aside>
 
      
       <div className="plantGrid">
            {plants.map((plant) => (
                <div key={plant.id} className="plantCard">
                <img src={plant.default_image?.medium_url || 'https://via.placeholder.com/150'} />
                <h4>{plant.common_name}</h4>
                <h4 className="prices"> $350 </h4>
                <button className = "Buy" onClick={() => window.location.href = `/product?id=${plant.id}`}>Buy</button>
                </div>
            ))}
        </div>  

    </div>
   );
 }
 
 export default Shop;
 