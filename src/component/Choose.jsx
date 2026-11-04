import React from 'react'
import "../component/CSS/Choose.css"
const Choose = () => {
  return (
    <>
   
    <div className="choose-us">
         <h2 className="choose-us-heading">
    Why Choose SHRIPRA?
  </h2>
        
        <div className="choose-card">
            <div className="choose-img">
                <img src="./fresh.png" alt="" />
            </div>
            <p>Fresh & <br />
            Healthy Food</p>
        </div>

         <div className="choose-card">
            <div className="choose-img">
                <img src="./bike.png" alt="" />
            </div>
            <p>Fresh & On Time <br />
           Delivery </p>
        </div>

         <div className="choose-card">
            <div className="choose-img">
                <img src="./secure.png" alt="" />
            </div>
            <p>Secure<br />
           Payments</p>
        </div>

         <div className="choose-card">
            <div className="choose-img">
                <img src="./kicthen.png" alt="" />
            </div>
            <p>Hygienic<br />
            Kitchen</p>
        </div>
    </div>



    
    </>
  )
}

export default Choose