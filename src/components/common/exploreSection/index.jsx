import React from "react";
import ExploreCard from "./exploreCard";
import "./exploreSection.css";

const ExploreSection = ({ restaurants, collectionName }) => {
   // console.log(restaurants);

   return (
      <section className="max-width explore-section">
         <div className="collection-title">{collectionName}</div>
         <div className="explore-grid">
            {restaurants.map((restaurant, i) => (
               <ExploreCard restaurant={restaurant} i={i} key={i} />
            ))}
         </div>
      </section>
   );
};

export default ExploreSection;
