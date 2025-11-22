import React, { useState } from "react";
import { commonOffers, bestOffers } from "../data/offer";

const allOffers = [...commonOffers, ...bestOffers];

const OffersByLabel: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const filteredOffers = selectedCategory
    ? allOffers.filter(
      (offer) =>
        offer.category === selectedCategory
    )
    : allOffers;

  const handleClick = (offer: typeof allOffers[0]) => {
    const category = offer.category || "";
    setSelectedCategory(category);
  };

  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-6">
        {filteredOffers.map((offer) => (
          <div
            key={offer.id}
            onClick={() => handleClick(offer)}
            className="border rounded-lg shadow p-4 relative overflow-hidden cursor-pointer hover:bg-gray-100"
          >
            <h3 className="text-lg font-bold mb-2">{offer.location}</h3>
            <p className="text-sm mb-1">{offer.people} people</p>
            <p className="text-sm mb-2">{offer.price}</p>
            {offer.hasGazar && (
              <p className="text-sm text-green-600 font-semibold">Has Gazar</p>
            )}

            {"overnight" in offer && (
              <div className="text-sm mt-1">
                <p>Overnight: {offer.night} nights</p>
                <p>Bathroom: {offer.bathroom}</p>
                <p>Pool: {offer.Pool}</p>
                <p>Code: {offer.Code}</p>
              </div>
            )}

            <div className="flex gap-2 mt-3 overflow-x-auto">
              {offer.image.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={offer.location}
                  className="w-20 h-20 object-cover rounded"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <button
          onClick={() => setSelectedCategory("")}
          className="mt-4 px-4 py-2 bg-gray-300 rounded"
        >
          Show All
        </button>
      )}
    </div>
  );
};

export default OffersByLabel;
