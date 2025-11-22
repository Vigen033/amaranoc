import React, { useState, useEffect } from "react";
import { items } from "../data/yes";
import { icons } from "../data/icons";

interface OvernightOption {
  label: string;
  value: string;
}
interface Icons {
  location: string;
  users: string;
  gazaraguyn: string;
  pitak: string;
}

interface OvernightProps {
  setHideBestOffers: React.Dispatch<React.SetStateAction<boolean>>;
  isActive: boolean;
  onActivate: () => void;
}

const Overnight: React.FC<OvernightProps> = ({ setHideBestOffers }) => {
  const [overnightOptions, setOvernightOptions] = useState<OvernightOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://amaranoc4-default-rtdb.firebaseio.com/overnightOptions.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        const optionsArray = Array.isArray(data) ? data : Object.values(data);
        setOvernightOptions(optionsArray);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (selectedOption === "Yes") {
      setHideBestOffers(true);
    } else {
      setHideBestOffers(false);
    }
  }, [selectedOption, setHideBestOffers]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <div>
        <p className="text-base font-medium absolute top-[560px] left-[20px]">
          Overnight availability
        </p>
        <div className="absolute top-[600px] left-[20px] flex gap-4">
          {overnightOptions.map((option, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedOption(option.label)}
              className={`px-4 py-2 rounded-full border ${selectedOption === option.label ? "bg-black text-white" : "border border-grey-200"
                }`}
            >
              {option.label}
            </button>
          ))}
        </div>

      </div>
      <div className="absolute top-[0px] left-[330px] ">
        {selectedOption === "Yes" && (
          <div className="absolute top-[300px] left-[20px] grid grid-cols-[330px_330px_330px] gap-6 ">
            {items.map((item) => (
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
        )}
      </div>
    </div>
  );
};

export default Overnight;
