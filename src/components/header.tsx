// Ներմուծում է React, useNavigate, և local store (useFavoriteStore)։
// Բեռնում է մենյուն Firebase Realtime Database-ից՝ headerMenu.json։
// Հսկում է scroll-ը՝ վերև շարժվելիս ցույց է տալիս "փակցված" (sticky) header։
// Ցույց է տալիս header bar, որտեղ կան՝
// patrastum e menyun

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderMenu from "./HeaderMenu";
import { useFavoriteStore } from "../store/favoritesStore";

interface MenuItem {
  label: string;
  className?: string;
}

const Header: React.FC = () => {
  const [headerMenu, setHeaderMenu] = useState<MenuItem[]>([]);
  const [showSticky, setShowSticky] = useState(false);

  const navigate = useNavigate();
  const { favorites } = useFavoriteStore();

  useEffect(() => {
    fetch("https://amaranoc4-default-rtdb.firebaseio.com/headerMenu.json")
      .then((res) => res.json())
      .then((data) => setHeaderMenu(data))
      .catch((err) => console.error("Fetch headerMenu error:", err));
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleScroll = () => {
      setShowSticky(true);

      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => setShowSticky(false), 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeout) clearTimeout(timeout);
    };
  }, []);

  const handleLoginClick = () => {
    navigate("/login");
  };

  const headerContent = (
    <div className="grid grid-cols-[310px_240px_100px_100px_100px_349px_60px_30px_270px] h-[93.2px]">
      <div className="flex justify-center items-center">
        <img
          className="h-11 w-40"
          src="https://amaranoc.am/images/logo.svg"
          alt="logo"
        />
      </div>

      <HeaderMenu menuItems={headerMenu} />

      <div className="flex justify-end items-center">
        <i className="fa-solid fa-globe text-black"></i>
      </div>

      <div
        className="flex justify-center items-center cursor-pointer"
        onClick={handleLoginClick}
      >
        <i className="fa-regular fa-user text-black"></i>
      </div>

      <div
        className="flex justify-center items-center relative cursor-pointer"
        onClick={() => navigate("/favorites")}
      >
        <i className="fa-regular fa-heart text-[19px]"></i>
        {favorites.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
            {favorites.length}
          </span>
        )}
      </div>

      <div className="flex justify-start items-center relative">
        <input
          className="h-[34px] w-[200px] rounded-full text-[#101623] border border-[#101623] px-2 text-[15px]"
          type="text"
          placeholder="Search"
        />
        <i className="fa-solid fa-magnifying-glass absolute right-2 text-[#101623] text-[13px]"></i>
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full bg-white shadow-md transition-transform duration-500 z-50 ${showSticky ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        {headerContent}
      </div>

      <div className="relative z-40">{headerContent}</div>

    </>
  );
};

export default Header;
