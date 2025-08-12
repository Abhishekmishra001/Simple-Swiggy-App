import React from "react";
import { CDN_URL } from "../utils/contants"; 

const RestaurantCard = ({ resName, cousine, stars, timeTake, resImage }) => {
  // console.log("Image ID:", resImage);
  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
     <img
  className="res-logo"
  src={`${CDN_URL}/${resImage}`}
  alt="res-logo"
/>
      <h3>{resName}</h3>
      <h4>{cousine}</h4>
      <h4>{stars} stars</h4>
      <h4>{timeTake} minutes</h4>
    </div>
    
  );
};

export default RestaurantCard;
