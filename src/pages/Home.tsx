import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

import ParentDiv from "../components/parentDiv";
import MapCal from "../components/mapCal";
import HouseTypes from "../components/HouseTypes";
import Squareblock from "../components/Squareblock";
import BestOffer from "../components/BestOffer";
import CommonOffers from "../components/CommonOffers";
import Pagination from "../components/Pagination";
import Footer from "../components/footer";
import LastPart from "../components/LastPart";
import SearchResults from "../components/SearchResults";
import SearchInput from "../components/SearchInput";
import MaxPeople from "../components/MaxPeople";
import PriceFilter from "../components/PriceFilter";
import DisplayItems from "../components/DisplayItems";
import OfferCard from "../components/OfferCard";

const Home: React.FC<{ onLogout: () => void; userEmail: string | null }> = ({
  onLogout,
  userEmail,
}) => {
  const [columns, setColumns] = useState(3);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [peopleCount, setPeopleCount] = useState<number>(0);
  const [filteredCount, setFilteredCount] = useState<number>(0);
  const [hideBestOffers, setHideBestOffers] = useState(false);
  const [selectedSet, setSelectedSet] = useState<number | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUid() {
      if (!userEmail) return;
      const usersSnapshot = await getDocs(collection(db, "users"));
      const currentUser = usersSnapshot.docs.find(
        (doc) => doc.data().email === userEmail
      );
    }
    fetchUid();
  }, [userEmail]);

  return (
    <div>
      <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {searchTerm ? (
        <SearchResults searchTerm={searchTerm} />
      ) : (
        <>
          <ParentDiv
            selectedRegions={selectedRegions}
            setSelectedRegions={setSelectedRegions}
            searchResults={undefined}
            maxPeopleCount={peopleCount}
            setFilteredCount={setFilteredCount}
            setHideBestOffers={setHideBestOffers}
          />

          <PriceFilter setFilteredCount={setFilteredCount} />
          <MaxPeople
            peopleCount={peopleCount}
            setPeopleCount={setPeopleCount}
            setFilteredCount={setFilteredCount}
          />
          <DisplayItems
            selectedSet={selectedSet}
            setSelectedSet={setSelectedSet}
            setHideBestOffers={setHideBestOffers}
          />
          <MapCal />

          <Squareblock setColumns={setColumns} />

          <BestOffer
            columns={columns}
            selectedRegions={selectedRegions}
            filteredCount={filteredCount}
            hideBestOffers={hideBestOffers}
          />

          <CommonOffers
            columns={columns}
            selectedRegion={selectedRegions[0] ?? null}
            filteredCount={filteredCount}
            hideBestOffers={hideBestOffers}
          />
          <HouseTypes setHideBestOffers={setHideBestOffers} />

          <Pagination columns={columns} />
          <Footer columns={columns} />
          <LastPart columns={columns} />

        </>
      )}

      <div className="p-5">
        <button
          onClick={onLogout}
          className="absolute top-2100 left-5 text-black px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Home;
