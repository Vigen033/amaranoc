import React, { useState } from "react";
import { houseTypes } from "../data/houseTypes";
import { commonOffers, bestOffers } from "../data/offer";
import { icons } from "../data/icons";

const allOffers = [...commonOffers, ...bestOffers];

interface HouseType {
  label: string;
  image: string;
  className?: string;
}

interface HouseTypesProps {
  setHideBestOffers: (hide: boolean) => void;
}

const HouseTypes: React.FC<HouseTypesProps> = ({ setHideBestOffers }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const handleClick = (label: string) => {
    const newCategory = label === selectedCategory ? "" : label;
    setSelectedCategory(newCategory);
    setHideBestOffers(Boolean(newCategory));
  };

  const filteredOffers = selectedCategory
    ? allOffers.filter((offer) => offer.category === selectedCategory)
    : [];

  return (
    <div>
      <div className="absolute top-[210px] left-[450px] h-[90px] w-[1020px] border-t border-b border-[#E5E7EB] flex overflow-x-auto whitespace-nowrap gap-5">
        {houseTypes.map((type: HouseType, idx: number) => (
          <div
            key={idx}
            className={`items-center grid justify-center cursor-pointer p-1 rounded ${selectedCategory === type.label ? "bg-gray-200" : ""
              }`}
            onClick={() => handleClick(type.label)}
          >
            <img className={type.className} src={type.image} alt={type.label} />
            <p className="hau2 text-center">{type.label}</p>
          </div>
        ))}
      </div>

      <div className="absolute top-[400px] left-[450px] w-[1020px] grid gap-[15px] grid-cols-[330px_330px_330px] transition-opacity duration-500">
        {filteredOffers.map((offer) => (
          <div
            key={offer.id}
            className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px] overflow-hidden "
          >
            <div className="relative h-[250px] w-full overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={Array.isArray(offer.image) ? offer.image[0] : offer.image}
                alt={`${offer.location} - Image 1`}
              />
            </div>

            <img src={icons.location} className="absolute top-[260px] left-2" alt="location" />
            <span className="absolute top-[260px] left-[40px] font-medium">{offer.location}</span>

            <img src={icons.users} className="absolute top-[260px] left-[160px]" alt="users" />
            <span className="absolute top-[260px] left-[190px] font-medium">{offer.people}</span>

            {offer.hasGazar && (
              <img src={icons.gazaraguyn} className="absolute top-[250px] right-[10px]" alt="gazaraguyn" />
            )}

            <img src={icons.pitak} className={offer.className} alt="pitak" />
            <span className={offer.class}>{offer.price}</span>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <button
          onClick={() => handleClick(selectedCategory)}
          className="mt-4 px-4 py-2 bg-gray-300 rounded"
        >
          Show All
        </button>
      )}
    </div>
  );
};

export default HouseTypes;
