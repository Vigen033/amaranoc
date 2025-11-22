import React, { useState } from "react";
import { commonOffers } from "../data/offer";
import { icons } from "../data/icons";
import OfferCard from "./OfferCard";

const CommonOffersSection: React.FC = () => {
    const [showAll, setShowAll] = useState(false);

    const offersToDisplay = showAll ? commonOffers : commonOffers.slice(0, 0);

    return (
        <div>
            <div className="grid grid-cols-3 gap-6 mt-40 px-12 relative top-[20px]">
                {offersToDisplay.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} icons={icons} />
                ))}
            </div>

            {!showAll && (
                <div
                    className="h-[50px] w-[120px] p-2 text-white bg-orange-400 items-center flex justify-center mt-8 mx-auto rounded-[50px] cursor-pointer relative top-[30px]"
                    onClick={() => setShowAll(true)}
                >
                    Show more
                </div>
            )}


        </div>
    );
};

export default CommonOffersSection;
