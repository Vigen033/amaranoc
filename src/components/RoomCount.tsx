import React, { useEffect, useState } from "react";
import { items1 } from "../data/arajin";
import { items2 } from "../data/erkrord";
import { items3 } from "../data/errord";
import { items4 } from "../data/chorrord";
import { items5 } from "../data/hingerord";
import { items6 } from "../data/vecerord";
import { icons } from "../data/icons";

type RoomOption = {
    label: string;
    className: string;
};

interface RoomCountProps {
    setHideBestOffers: React.Dispatch<React.SetStateAction<boolean>>;
    isActive: boolean;
    onActivate: () => void;
}

const RoomCount: React.FC<RoomCountProps> = ({ setHideBestOffers }) => {
    const [roomCounts, setRoomCounts] = useState<RoomOption[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [currentItems, setCurrentItems] = useState<any[]>([]);

    useEffect(() => {
        fetch("https://amaranoc4-default-rtdb.firebaseio.com/roomCounts.json")
            .then((res) => {
                if (!res.ok) throw new Error("Network response was not ok");
                return res.json();
            })
            .then((data) => {
                if (data) {
                    const roomCountsArray: RoomOption[] = Array.isArray(data)
                        ? data
                        : Object.values(data);
                    setRoomCounts(roomCountsArray);
                }
                setLoading(false);
            })
            .catch((err: Error) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const handleClick = (label: string) => {
        setSelectedOption(label);
        setHideBestOffers(true);

        switch (label) {
            case "1":
                setCurrentItems(items1);
                break;
            case "2":
                setCurrentItems(items2);
                break;
            case "3":
                setCurrentItems(items3);
                break;
            case "4":
                setCurrentItems(items4);
                break;
            case "5":
                setCurrentItems(items5);
                break;
            case "6 and more":
                setCurrentItems(items6);
                break;
            default:
                setCurrentItems([]);
        }
    };

    if (loading) return <p>Loading room counts...</p>;
    if (error) return <p>Error loading room counts: {error}</p>;

    return (
        <div>
            <div>
                <p className="text-base font-medium absolute top-[670px] left-[20px]">
                    Room count
                </p>

                <div className="absolute top-[710px] left-[20px] grid grid-cols-3 gap-1">
                    {roomCounts.map((option, index) => (
                        <div
                            key={index}
                            className={`${option.className} cursor-pointer ${selectedOption === option.label ? "bg-black text-white" : ""
                                }`}
                            onClick={() => handleClick(option.label)}
                        >
                            {option.label}
                        </div>
                    ))}
                </div>

            </div>

            <div className=" grid  grid-cols-[330px_330px_330px] absolute left-[350px] top-[300px] h-[370px] gap-4">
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
        </div>
    );
};

export default RoomCount;
