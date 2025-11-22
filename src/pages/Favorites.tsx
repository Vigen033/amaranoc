// pages/Favorites.tsx
import React from "react";
import { useFavoriteStore } from "../store/favoritesStore";
import { bestOffers } from "../data/offer";
import { commonOffers } from "../data/offer";
import { icons } from "../data/icons";

const Favorites: React.FC = () => {
    const { favorites, toggleFavorite } = useFavoriteStore();

    // Combine both offer arrays and filter favorites
    const allOffers = [...bestOffers, ...commonOffers];
    const favoriteOffers = allOffers.filter(offer =>
        favorites.includes(offer.id.toString())
    );

    return (
        <div className="grid justify-center">
            <div className="p-5 grid grid-cols-3 gap-6 ">
                {favoriteOffers.map((offer) => {
                    // Handle both string and string[] for image - get the first image
                    const imageUrl = Array.isArray(offer.image) ? offer.image[0] : offer.image;

                    return (
                        <div
                            key={offer.id}
                            className="relative h-[370px] w-[330px] rounded-lg shadow-lg"
                        >
                            {/* Image */}
                            <img
                                src={imageUrl}
                                alt={offer.location}
                                className="h-[250px] w-full rounded-t-lg object-cover"
                            />

                            {/* Heart icon */}
                            <i
                                className={`fa-heart absolute top-2 right-2 text-2xl cursor-pointer ${favorites.includes(offer.id.toString())
                                        ? "fa-solid text-red-500"
                                        : "fa-regular text-black"
                                    }`}
                                onClick={() => toggleFavorite(offer.id.toString())}
                            ></i>

                            {/* Location and people info */}
                            <div className="flex justify-between items-center mt-2 px-2">
                                <div className="flex items-center gap-1">
                                    <img src={icons.location} alt="location" className="w-4 h-4" />
                                    <span className="font-medium">{offer.location}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <img src={icons.users} alt="users" className="w-4 h-4" />
                                    <span className="font-medium">{offer.people}</span>
                                </div>
                            </div>

                            {/* Gazar */}
                            {offer.hasGazar && (
                                <img
                                    src={icons.gazaraguyn}
                                    alt="gazaraguyn"
                                    className="absolute bottom-10 right-4 w-6 h-6"
                                />
                            )}

                            {/* Price tag and price */}
                            <img
                                src={icons.pitak}
                                alt="pitak"
                                className="absolute bottom-2 left-2 w-6 h-6"
                            />
                            <span className="absolute bottom-2 left-10 font-medium">
                                {offer.price}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Favorites;