import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import React, { useState, useEffect } from "react";
const OfferCard: React.FC<{
    offer: {
        id: number;
        image: string[];
        location: string;
        people: number;
        price: string;
        className: string;
        class: string;
    };
    icons: { users: string; pitak: string };
}> = ({ offer, icons }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const goToPrevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? offer.image.length - 1 : prev - 1
        );
    };

    const goToNextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === offer.image.length - 1 ? 0 : prev + 1
        );
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) =>
                prev === offer.image.length - 1 ? 0 : prev + 1
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [offer.image.length]);

    return (
        <div className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px] overflow-hidden">
            <div className="relative h-[250px] w-full overflow-hidden">
                <img
                    className="h-full w-full object-cover"
                    src={offer.image[currentImageIndex]}
                    alt={offer.location}
                />


            </div>

            <div className="absolute top-[260px] left-2 flex items-center space-x-2">
                <span className="font-medium">{offer.location}</span>
            </div>

            <img
                src={icons.users}
                className="absolute top-[257px] left-[210px]"
                alt="users"
            />
            <div className="absolute top-[260px] left-[240px]">
                <span className="font-medium">{offer.people}</span>
            </div>

            <img src={icons.pitak} className={offer.className} alt="pitak" />
            <span className={offer.class}>{offer.price}</span>
        </div>
    );
};
export default OfferCard;
