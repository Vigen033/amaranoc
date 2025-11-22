import React, { useState, useEffect } from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";

interface Offer {
  id: number;
  image: string[];
  location: string;
  people: number;
  hasGazar: boolean;
  price: string;
  className: string;
  class: string;
}

interface BestOfferProps {
  columns: number;
  selectedRegions: string[];
  filteredCount: number;
  hideBestOffers: boolean;
}

const BestOffer: React.FC<BestOfferProps> = ({
  columns,
  selectedRegions,
  filteredCount,
  hideBestOffers,
}) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const gridCols =
    columns === 2
      ? "grid-cols-[500px_500px]"
      : "grid-cols-[330px_330px_330px]";

  const shouldHide =
    selectedRegions.length > 0 || filteredCount > 0 || hideBestOffers;

  return (
    <div
      className={`absolute top-[400px] left-[450px] w-[1020px] grid gap-[15px] ${gridCols} transition-opacity duration-500`}
      style={{
        opacity: shouldHide || loading ? 0 : 1,
        pointerEvents: shouldHide || loading ? "none" : "auto",
      }}
    >
      {loading || shouldHide ? (
        <div className="col-span-full flex justify-center items-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        bestOffers.map((offer, idx) => {
          if (columns === 2 && idx === 8) return null;
          return <BestOfferItem key={offer.id} offer={offer} icons={icons} />;
        })
      )}
    </div>
  );
};

export default BestOffer;
