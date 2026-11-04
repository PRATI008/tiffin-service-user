import React from "react";
import './Cards.css'

const Cards=()=>{
return(
    <>
   <div className="cards">
    <div className="categories">
        <h2>Categories</h2>
        <a href="">See All</a>
    </div>
    <div className="food-card">
    <div className="food-img">
       
        <img src="./paneerthali.png" alt="" />
    </div>
    <p>Paneer Thali</p>
    </div>

   <div className="food-card">
    <div className="food-img">
         
        <img src="./veg-minithali.png" alt="" />
    </div>
    <p>Veg Minithali</p>
    
    </div>

    <div className="food-card">
    <div className="food-img">
        <img src="./chola-bhatoora.png" alt="" />
    </div>
    <p>Chola Bhatoora</p>
    </div>

   <div className="food-card">
    <div className="food-img">
        <img src="./fry-rice.jpg" alt="" />
    </div>
    <p>Fry Rice</p> 
    </div>

    <div className="food-card">
    <div className="food-img">
        <img src="./dal-chawal.jpg" alt="" />
    </div>
    <p>Dal Chawal</p>
    </div>

    <div className="food-card">
    <div className="food-img">
      
        <img src="./rajma-chawal.jpg" alt="" />
    </div>
    <p>Rajma Chawal</p>
    
    </div>
    <div className="food-card">
    <div className="food-img">
         {/* <span className="badge">20% OFF</span> */}
        <img src="./dosa.jpg" alt="" />
    </div>
    <p>Fresh Dosa</p>
   
    </div>

   
</div>







    </>
)
}
export default Cards;