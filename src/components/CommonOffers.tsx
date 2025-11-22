import React from "react";
import { commonOffers } from "../data/offer";
import { icons } from "../data/icons";
import CommonOffersItem from "./CommonOffersItem";

interface Offer {
    id: number;
    image: string | string[];
    location: string;
    people: number;
    hasGazar: boolean;
    price: string;
    className: string;
    class: string;
}

interface CommonOffersProps {
    columns: number;
    selectedRegion: string | null;
    filteredCount: number;
    hideBestOffers: boolean;
}

const CommonOffers: React.FC<CommonOffersProps> = ({
    columns,
    selectedRegion,
    filteredCount,
    hideBestOffers
}) => {
    const gridCols =
        columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

    const positionStyle =
        columns === 2
            ? "top-[2000px] left-[450px]"
            : "top-[1600px] left-[450px]";

    const containerStyle =
        filteredCount > 0 || hideBestOffers
            ? "opacity-0 pointer-events-none transition-opacity duration-500"
            : "opacity-100 transition-opacity duration-500";

    return (
        <div>
            <p className="absolute top-[1560px] left-[450px] font-medium text-[16px]">
                Common Offers
            </p>

            <div
                className={`absolute w-[1020px] grid gap-4 ${gridCols} ${containerStyle} ${positionStyle}`}
            >
                {commonOffers.map((offer: Offer, idx) => {
                    if (columns === 2 && idx === 8) return null;

                    const style =
                        !selectedRegion || offer.location === selectedRegion
                            ? "opacity-100"
                            : "opacity-0 pointer-events-none";

                    return (
                        <div key={idx} className={style}>
                            <CommonOffersItem offer={offer} icons={icons} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CommonOffers;