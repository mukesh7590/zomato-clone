import React from "react";
import "./deliveryItem.css";
const DeliveryItem = ({ item }) => {
   return (
      <section>
         <div className="delivery-item-cover">
            <img
               src={item.cover}
               alt={item.title}
               className="delivery-item-image"
            />
         </div>
         <div className="delivery-item-title">{item.title}</div>
      </section>
   );
};

export default DeliveryItem;
