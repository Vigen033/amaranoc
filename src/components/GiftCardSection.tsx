import React from "react";
import GiftCardSelector from "../components/GiftCardSelector";

const GiftCardSection: React.FC = () => {
    return (
        <div className="grid grid-cols-[700px_700px] relative left-[50px] top-[100px] gap-7">
            <div className="grid grid-rows-[200px_150px] p-[20px] rounded-[30px] bg-[#FBFBFB]">
                <div className="text-[32px] font-bold border-b border-orange-500">
                    ORDER A <span className="text-orange-400">GIFT CARD</span>
                    <br />
                    SALES.GIFT-CARD.FOR-YOU-AND-OR-
                    <br />
                    FRIENDS
                </div>
                <div className="relative top-[30px] font-normal w-[600px]">
                    Don't miss our exclusive discount cards. If you're planning your next
                    holiday with friends or family, our discount cards offer unbeatable
                    savings on a wide range of holiday homes and services. Choose the
                    discount amount on the card.
                </div>
            </div>

            <div className="bg-gradient-to-tr from-[#fd993a] to-[#e15b1e] rounded-[30px] grid justify-center">
                <img
                    className="h-[80px] w-[296px] relative top-[30px] left-[40px]"
                    src="https://amaranoc.am/images/white-logo.svg"
                    alt="logo"
                />
                <GiftCardSelector />
            </div>
        </div>
    );
};

export default GiftCardSection;
