import React from "react";
import { items } from "../data/search";
import { icons } from "../data/icons";

export interface Offer {
    id: number;
    image: string;
    location: string;
    people: number;
    hasGazar: boolean;
    price: string | number;
    class: string;
    className: string;
}

interface OffersListProps {
    selectedRegions: string[];
    searchResults?: Offer[];
}

const OffersList: React.FC<OffersListProps> = ({ selectedRegions, searchResults }) => {
    const filteredItems = selectedRegions.length
        ? (searchResults ?? items).filter((item) => selectedRegions.includes(item.location))
        : searchResults ?? items;

    return (
        <div className="grid  grid-cols-[330px_330px_330px] absolute left-[-40px] top-[200px] h-[370px] gap-4">
            {filteredItems.map((item) => (
                <div
                    key={item.id}
                    className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px] transition-opacity duration-500"
                    style={{ opacity: selectedRegions.length > 0 ? 1 : 0 }}
                >
                    <img
                        className="h-[250px] w-full rounded-t-lg object-cover"
                        src={item.image}
                        alt={item.location}
                    />

                    <i
                        className="fa-regular fa-heart absolute top-2 right-2 cursor-pointer text-2xl"
                    ></i>

                    <img
                        src={icons.location}
                        className="absolute top-[260px] left-2 w-4 h-4"
                        alt="location"
                    />
                    <span className="absolute top-[260px] left-10 font-medium">
                        {item.location}
                    </span>
                    <img
                        src={icons.users}
                        className="absolute top-[290px] left-2 w-4 h-4"
                        alt="users"
                    />
                    <span className="absolute top-[290px] left-10 font-medium">
                        {item.people}
                    </span>
                    {item.hasGazar && (
                        <img
                            src={icons.gazaraguyn}
                            className="absolute bottom-10 right-4 w-6 h-6"
                            alt="gazar"
                        />
                    )}
                    <img src={icons.pitak} className={item.className} alt="pitak" />
                    <span className={item.class}>{item.price}</span>
                </div>
            ))}
        </div>

    );
};

export default OffersList;
