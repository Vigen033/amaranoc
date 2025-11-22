import React, { useState } from "react";
import RegionFilter from "./RegionFilter";
import PriceFilter from "./PriceFilter";
import MaxPeople from "./MaxPeople";
import Overnight from "./Overnight";
import RoomCount from "./RoomCount";
import PoolOptions from "./PoolOptions";
import Advantages from "./Advantages";
import OffersList, { Offer } from "./OffersList";

interface ParentDivProps {
  selectedRegions: string[];
  setSelectedRegions: React.Dispatch<React.SetStateAction<string[]>>;
  searchResults?: Offer[];
  maxPeopleCount: number;
  setFilteredCount: React.Dispatch<React.SetStateAction<number>>;
  setHideBestOffers: React.Dispatch<React.SetStateAction<boolean>>;
}

const ParentDiv: React.FC<ParentDivProps> = ({
  selectedRegions,
  setSelectedRegions,
  searchResults,
  setFilteredCount,
  setHideBestOffers,
}) => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [peopleCount, setPeopleCount] = useState<number>(0);

  return (
    <div className="flex gap-5">
      <div className="h-[1600px] border border-gray-200 relative left-[100px] top-[30px] rounded-[20px] p-5 flex flex-col gap-5">
        <RegionFilter
          selectedRegions={selectedRegions}
          setSelectedRegions={setSelectedRegions}
          isActive={activeFilter === "region"}
          onActivate={() => setActiveFilter("region")}
        />
        <Overnight
          setHideBestOffers={setHideBestOffers}
          isActive={activeFilter === "overnight"}
          onActivate={() => setActiveFilter("overnight")}
        />

        <RoomCount
          setHideBestOffers={setHideBestOffers}
          isActive={activeFilter === "roomCount"}
          onActivate={() => setActiveFilter("roomCount")}
        />
        <PoolOptions
          setHideBestOffers={setHideBestOffers}
          isActive={activeFilter === "pool"}
          onActivate={() => setActiveFilter("pool")}
        />
        <Advantages />
      </div>

      <div className="flex-1 relative left-[150px] top-[120px]">
        <OffersList
          selectedRegions={selectedRegions}
          searchResults={searchResults}
        />
      </div>
    </div>
  );
};

export default ParentDiv;
