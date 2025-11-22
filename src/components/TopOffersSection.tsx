import React from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import OfferCard from "./OfferCard";

const TopOffersSection: React.FC = () => {
    return (
        <div>
            <div className="h-[2px] w-[530px] bg-black relative left-[70px] top-[200px]"></div>
            <div className="absolute left-[650px] top-[1110px] text-[40px] font-bold font-sans">
                TOP OFFERS
            </div>
            <div className="h-[2px] w-[530px] bg-black relative left-[930px] top-[200px]"></div>

            <div className="grid grid-cols-3 gap-6 mt-40 px-12 relative top-[150px]">
                {bestOffers.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} icons={icons} />
                ))}
            </div>


        </div>
    );
};

export default TopOffersSection;
