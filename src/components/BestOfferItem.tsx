import React, { useState, useEffect } from "react";
import { useFavoriteStore } from "../store/favoritesStore";
import { Offer } from "../types/Offere";
import { useNavigate } from "react-router-dom";
interface Icons {
  location: string;
  users: string;
  gazaraguyn: string;
  pitak: string;
}

interface BestOfferItemProps {
  offer: Offer;
  icons: Icons;
}

const BestOfferItem: React.FC<BestOfferItemProps> = ({ offer, icons }) => {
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
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const goToNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToPrevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px] overflow-hidden"
      onClick={() => navigate(`/offer/${offer.id}`)}
    >
      <div className="relative h-[250px] w-full overflow-hidden">
        <img
          className="h-full w-full object-cover transition-opacity duration-500"
          src={images[currentImageIndex]}
          alt={`${offer.location} - Image ${currentImageIndex + 1}`}
        />

        {images.length > 1 && (
          <>
            {/* <button
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/70 rounded-full p-1 hover:bg-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                goToPrevImage();
              }}
              aria-label="Previous image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/70 rounded-full p-1 hover:bg-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                goToNextImage();
              }}
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button> */}
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'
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
        {/* 
        {images.length > 1 && (
          <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
            {currentImageIndex + 1} / {images.length}
          </div>
        )} */}
      </div>

      <i
        className={`fa-heart absolute top-3 right-3 cursor-pointer text-2xl z-10 ${isFavorite ? "fa-solid text-red-500" : "fa-regular text-white"
          }`}
        onClick={() => toggleFavorite(offerIdStr)}
      ></i>

      <img src={icons.location} className="absolute top-[260px] left-2" alt="location" />
      <span className="absolute top-[260px] left-[40px] font-medium">{offer.location}</span>

      <img src={icons.users} className="absolute top-[260px] left-[160px]" alt="users" />
      <span className="absolute top-[260px] left-[190px] font-medium">{offer.people}</span>

      {
        offer.hasGazar && (
          <img src={icons.gazaraguyn} className="absolute top-[250px] right-[10px]" alt="gazaraguyn" />
        )
      }

      <img src={icons.pitak} className={offer.className} alt="pitak" />
      <span className={offer.class}>{offer.price}</span>
    </div >
  );
};

export default BestOfferItem;