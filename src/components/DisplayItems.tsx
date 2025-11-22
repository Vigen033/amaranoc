import React from "react";
import { items1 } from "../data/arajin";
import { items2 } from "../data/erkrord";
import { items3 } from "../data/errord";
import { icons } from "../data/icons";

interface DisplayItemsProps {
    selectedSet: number | null;
    setSelectedSet: React.Dispatch<React.SetStateAction<number | null>>;
    setHideBestOffers: React.Dispatch<React.SetStateAction<boolean>>;
}
interface Icons {
    location: string;
    users: string;
    gazaraguyn: string;
    pitak: string;
}
const DisplayItems: React.FC<DisplayItemsProps> = ({ selectedSet, setSelectedSet, setHideBestOffers }) => {
    const getCurrentItems = () => {
        if (selectedSet === 1) return items1;
        if (selectedSet === 2) return items2;
        if (selectedSet === 3) return items3;
        return [];
    };

    const currentItems = getCurrentItems();

    const handleSetClick = (num: number) => {
        if (selectedSet === num) {
            setSelectedSet(null);
            setHideBestOffers(false);
        } else {
            setSelectedSet(num);
            setHideBestOffers(true);
        }
    };

    return (
        <div>
            <p className="text-base font-medium absolute top-[1000px] left-[120px]">Bathrooms count</p>

            <div className=" gap-4 mb-4 absolute top-[1050px] left-[120px] grid grid-cols-3 ">
                <button className="px-4 py-2 rounded-full border bg-black text-white">All</button>
                {[1, 2, 3].map((num) => (
                    <button
                        key={num}
                        className={`px-4 py-2 rounded-full border ${selectedSet === num ? "bg-black text-white" : "border border-grey-200"}`}
                        onClick={() => handleSetClick(num)}
                    >
                        {num}
                    </button>
                ))}
            </div>

            <div className=" grid  grid-cols-[330px_330px_330px] absolute left-[450px] top-[400px] h-[370px] gap-4">
                {currentItems.map((item) => (
                    <div key={item.id} className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px]">
                        < img
                            className="h-[250px] w-full rounded-t-lg object-cover"
                            src={item.image}
                        />

                        < i
                            className={`fa-regular fa-heart absolute top-2 right-2 cursor-pointer text-2xl`}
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
                        {
                            item.hasGazar && (
                                <img
                                    src={icons.gazaraguyn}
                                    className="absolute bottom-10 right-4 w-6 h-6"
                                    alt="gazar"
                                />
                            )
                        }
                        <img src={icons.pitak} className={item.className} alt="pitak" />
                        <span className={item.class}>{item.price}</span>
                    </div>
                ))}
            </div>
        </div >
    );
};

export default DisplayItems;
