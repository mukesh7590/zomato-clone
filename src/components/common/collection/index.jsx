import React from "react";
import Slider from "react-slick";
import NextArrow from "../craousel/NextArrow";
import PrevArrow from "../craousel/PrevArrow";
import "./collection.css";

const settings = {
   infinite: false,
   slidesToShow: 4,
   slidesToScroll: 1,
   nextArrow: <NextArrow />,
   prevArrow: <PrevArrow />,
};

const Collection = ({ list }) => {
   return (
      <section className="collection-wrapper">
         <div className="max-width collection">
            <div className="collection-title">Collection</div>
            <div className="collection-subtitle-row">
               <div className="collection-subtitle-text">
                  Explore curated lists of top restaurants, cafes, pubs, and
                  bars in Dehradun, based on trends
               </div>
               <div className="collection-location">
                  <div>All Collection in Dehradun</div>
                  <i className="fi fi-rr-caret-right absolute-center"></i>
               </div>
            </div>

            <Slider {...settings}>
               {list.map((item) => (
                  <div>
                     <div className="collection-cover">
                        <img
                           src={item.cover}
                           alt={item.title}
                           className="collection-image"
                        />
                        <div className="gradient-bg"></div>
                        <div className="collection-card-title">
                           {item.title}
                        </div>
                        <div className="collection-card-subtitle">
                           <div>{item.places}</div>
                           <i className="fi fi-rr-caret-right absolute-center"></i>
                        </div>
                     </div>
                  </div>
               ))}
            </Slider>
         </div>
      </section>
   );
};

export default Collection;
