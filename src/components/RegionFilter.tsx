import React, { useEffect, useState } from "react";

interface Region {
  name: string;
  count?: number;
}

interface RegionFilterProps {
  selectedRegions: string[];
  setSelectedRegions: (names: string[]) => void;
  isActive: boolean;
  onActivate: () => void;
}

const RegionFilter: React.FC<RegionFilterProps> = ({
  selectedRegions,
  setSelectedRegions,

}) => {
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://amaranoc4-default-rtdb.firebaseio.com/regions.json")
      .then((res) => res.json())
      .then((data) => {
        const regionsArray = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
        setRegions(regionsArray);
        setLoading(false);
      })
      .catch(() => {
        setRegions([]);
        setLoading(false);
      });
  }, []);

  const handleChange = (name: string) => {
    if (selectedRegions.includes(name)) {
      setSelectedRegions(selectedRegions.filter((r) => r !== name));
    } else {
      setSelectedRegions([...selectedRegions, name]);
    }
  };

  return (
    <div className="w-[278px] h-[1750px]">
      <p className="font-medium">Regions</p>
      <div className="overflow-y-scroll h-[200px] grid grid-rows-[repeat(16,30px)] mt-5">
        {regions.map((region, idx) => (
          <label key={idx} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedRegions.includes(region.name)}
              onChange={() => handleChange(region.name)}
            />
            <span className="text-gray-600">{region.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RegionFilter;
