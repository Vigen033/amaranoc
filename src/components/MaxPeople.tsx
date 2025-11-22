import React, { useState, useEffect } from "react";
import { items } from "../data/search";
import { icons } from "../data/icons";

interface MaxPeopleProps {
  peopleCount: number;
  setPeopleCount: React.Dispatch<React.SetStateAction<number>>;
  setFilteredCount: React.Dispatch<React.SetStateAction<number>>;
}
interface Icons {
  location: string;
  users: string;
  gazaraguyn: string;
  pitak: string;
}
const MaxPeople: React.FC<MaxPeopleProps> = ({
  peopleCount,
  setPeopleCount,
  setFilteredCount
}) => {
  const [displayItems, setDisplayItems] = useState(items);

  const handleMinus = () => {
    if (peopleCount > 0) setPeopleCount(prev => prev - 1);
  };

  const handlePlus = () => {
    setPeopleCount(prev => prev + 1);
  };

  useEffect(() => {
    const filtered = items.filter(item => item.people <= peopleCount);
    filtered.sort((a, b) => b.people - a.people);
    setDisplayItems(filtered);
    setFilteredCount(filtered.length);
  }, [peopleCount, setFilteredCount]);

  return (
    <div>
      <p className="text-[16px] font-medium mb-2 absolute top-[580px] left-[120px] w-[300px]">Max people count</p>
      <div className="flex items-center gap-2 mb-4 absolute top-[620px] left-[120px]">
        <button
          className="h-10 w-10 bg-gray-200 rounded-full flex justify-center items-center font-medium cursor-pointer"
          onClick={handleMinus}
        >
          -
        </button>
        <input
          className="w-16 p-2 text-center border border-gray-200 rounded-md"
          type="number"
          value={peopleCount}
          readOnly
        />
        <button
          className="h-10 w-10 bg-gray-200 rounded-full flex justify-center items-center font-medium cursor-pointer"
          onClick={handlePlus}
        >
          +
        </button>
      </div>
      < div className=" w-full rounded-lg  bg-white absolute top-[400px] left-[0px]" >



        <div className=" grid  grid-cols-[330px_330px_330px] absolute left-[450px] top-[0px] h-[370px] gap-4" >
          {displayItems.length > 0 ? (
            displayItems.map(item => (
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
            ))
          ) : (
            <p className="text-gray-500"></p>
          )}
        </div >
      </div >
    </div >
  );
};

export default MaxPeople;
