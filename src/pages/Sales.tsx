import domik from "../assets/domik.png";
import domik2 from "../assets/domik2.png";
import domik3 from "../assets/domik3.png";
import GiftCardSelector from "../components/GiftCardSelector";
import GiftCardSection from "../components/GiftCardSection";
import CommonOffersSection from "../components/CommonOffersSection";
import Footertwo from "../components/footertwo";
import LastParttwo from "../components/LastParttwo";

import SpecialDiscount from "../components/SpecialDiscount";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import TopOffersSection from "../components/TopOffersSection";

import React, { useState, useEffect } from "react";

interface SaleItem {
    id: number;
    title: string;
    image: string;
}

const salesData: SaleItem[] = [
    { id: 1, title: "Discount 1", image: domik },
    { id: 2, title: "Discount 2", image: domik2 },
    { id: 3, title: "Discount 3", image: domik3 },
];

const Sales: React.FC<{ onLogout: () => void; userEmail: string | null }> = ({
    onLogout,
    userEmail,
}) => {
    return (
        <div>
            <SpecialDiscount salesData={salesData} />


            <GiftCardSection />
            <TopOffersSection />
            <CommonOffersSection />
            <Footertwo />
            <LastParttwo />
        </div >
    );
};




export default Sales;
