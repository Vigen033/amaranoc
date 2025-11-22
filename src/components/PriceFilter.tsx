import React, { useState, useEffect } from "react";
import { items } from "../data/search";
import { icons } from "../data/icons";
interface PriceFilterProps {
  setFilteredCount: React.Dispatch<React.SetStateAction<number>>;
}

const PriceFilter: React.FC<PriceFilterProps> = ({ setFilteredCount }) => {
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [displayItems, setDisplayItems] = useState<typeof items>([]);

  useEffect(() => {
    if (minPrice === 0 && maxPrice === 0) {
      setDisplayItems([]);
      setFilteredCount(0);
      return;
    }

    const filtered = items.filter((item) => {
      const priceNumber = Number(item.price.replace(/[^0-9]/g, ""));
      return (
        (minPrice === 0 || priceNumber >= minPrice) &&
        (maxPrice === 0 || priceNumber <= maxPrice)
      );
    });

    setDisplayItems(filtered);
    setFilteredCount(filtered.length);
  }, [minPrice, maxPrice, setFilteredCount]);

  return (
    <div>
      <p className="absolute text-[16px]  font-normal top-[430px] left-[120px]">Price</p>
      <div className="absolute top-[425px] left-[180px] border border-1-blue rounded-full h-9 w-9 flex font-medium justify-center items-center bg-black text-white">Դ</div>
      <div className="absolute top-[425px] left-[230px] border border-1-blue rounded-full h-9 w-9 flex justify-center items-center"><i className="fa-solid fa-dollar-sign"></i></div>
      <div className="absolute top-[425px] left-[280px] border border-1-blue rounded-full h-9 w-9 flex justify-center items-center"><i className="fa-solid fa-euro-sign"></i></div>
      <div className="absolute top-[425px] left-[330px] border border-1-blue rounded-full h-9 w-9 flex justify-center items-center"><i className="fa-solid fa-ruble-sign"></i></div>


      < div className="absolute  rounded-lg bg-white mb-4 left-[120px] top-[480px] w-[200px]" >
        <p className="text-[16px] font-medium mb-2">Price Filter</p>
        <div className="flex items-center gap-2 mb-4">
          <input
            type="number"
            placeholder="From"
            className="w-20 p-2 border border-gray-200 rounded-md"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
          />
          <span className="mx-2 font-medium">-</span>
          <input
            type="number"
            placeholder="To"
            className="w-20 p-2 border border-gray-200 rounded-md"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>


      </div >

      <div className=" grid  grid-cols-[330px_330px_330px] absolute left-[430px] top-[400px] h-[370px] gap-4" >
        <p className="absolute top-[-70px] left-[20px] font-medium ">Best Offers</p>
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
    </div>

  );
};

export default PriceFilter;
