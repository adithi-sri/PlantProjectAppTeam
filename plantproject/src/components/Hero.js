import "./Hero.css"
import {useState} from 'react'

function Hero({value}){
    //const [description,setDescription] = useState();
    
    return(
        <>
            
            <h1 className = 'shop'>{value}</h1>
            <h2 className = 'descrip    tion'> Find the perfect plant for your space </h2>
            
        </>
    )
}

export default Hero