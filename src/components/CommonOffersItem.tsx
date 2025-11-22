import React, { useState, useEffect } from "react";
import { useFavoriteStore } from "../store/favoritesStore";
import { useNavigate } from "react-router-dom";

// Offer interface
interface Offer {
    id: string | number;
    image: string | string[];
    location: string;
    people: number;
    hasGazar?: boolean;
    className?: string;
    class?: string;
    price: string | number;
}

// Icons interface
interface Icons {
    location: string;
    users: string;
    gazaraguyn: string;
    pitak: string;
}

interface CommonOffersItemProps {
    offer: Offer;
    icons: Icons;
}

const CommonOffersItem: React.FC<CommonOffersItemProps> = ({ offer, icons }) => {
    const { favorites, toggleFavorite } = useFavoriteStore();
    const offerIdStr = offer.id.toString();
    const isFavorite = favorites.includes(offerIdStr);
    const navigate = useNavigate();

    const images = Array.isArray(offer.image) ? offer.image : [offer.image];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            );
        }, 4000);

        return () => clearInterval(interval);
    }, [images.length]);

    const goToImage = (index: number) => {
        setCurrentImageIndex(index);
    };

    return (
        <div
            className={`rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px] overflow-hidden cursor-pointer ${isFavorite ? "border-2 border-red-500" : ""
                }`}
            onClick={() => navigate(`/offer/${offer.id}`)}
        >
            <div className="relative h-[250px] w-full overflow-hidden">
                <img
                    src={images[currentImageIndex]}
                    className="h-full w-full object-cover transition-opacity duration-500"
                    alt={`${offer.location} - image ${currentImageIndex + 1}`}
                />

                {images.length > 1 && (
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                className={`h-2 w-2 rounded-full transition-colors ${index === currentImageIndex ? "bg-white" : "bg-white/50"
                                    }`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    goToImage(index);
                                }}
                                aria-label={`Go to image ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            <i
                className={`fa-heart absolute top-3 right-3 cursor-pointer text-2xl z-10 ${isFavorite ? "fa-solid text-red-500" : "fa-regular text-white"
                    }`}
                onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(offerIdStr);
                }}
            ></i>

            <img
                src={icons.location}
                className="absolute top-[260px] left-2"
                alt="location"
            />
            <span className="absolute top-[260px] left-[40px] font-medium">
                {offer.location}
            </span>

            <img
                src={icons.users}
                className="absolute top-[260px] left-[160px]"
                alt="users"
            />
            <span className="absolute top-[260px] left-[190px] font-medium">
                {offer.people}
            </span>

            {offer.hasGazar && (
                <img
                    src={icons.gazaraguyn}
                    className="absolute top-[250px] right-[10px]"
                    alt="gazar"
                />
            )}

            <img src={icons.pitak} className={offer.className} alt="pitak" />
            <span className={offer.class}>{offer.price}</span>
        </div>
    );
};

export default CommonOffersItem;
