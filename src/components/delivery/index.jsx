import React from "react";
import DeliverCollections from "../delivery/deliveryCollections";
import TopBrands from "../delivery/topBrands";
import Filters from "../common/filters";
import ExploreSection from "../common/exploreSection";
import "./delivery.css";
import { restaurants } from "../../data/restaurants";

const deliveryFilters = [
   {
      id: 1,
      icon: <i className="fi fi-rr-settings-sliders absolute-center"></i>,
      title: "Filters",
   },
   {
      id: 2,
      title: "Rating: 4.0+",
   },
   {
      id: 3,
      title: "Safe and Hygienic",
   },
   {
      id: 4,
      title: "Pure Veg",
   },
   {
      id: 5,
      title: "Delivery Time",
      icon: <i className="fi fi-rr-apps-sort absolute-center"></i>,
   },
   {
      id: 6,
      title: "Great Offers",
   },
];

// getting the data from restaurants data
const restaurantsList = restaurants;

const Delivery = () => {
   return (
      <section>
         <div className="max-width">
            {/* Filters component */}
            <Filters filterList={deliveryFilters} />
         </div>

         <DeliverCollections />
         <TopBrands />
         {/* Explore Section */}
         <ExploreSection
            restaurants={restaurantsList}
            collectionName="Delivery Restaurants in Bangalore"
         />
      </section>
   );
};

export default Delivery;
