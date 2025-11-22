import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import OfferCard from "./OfferCard";
import Footertree from "../components/footerfive";
import LastParttree from "../components/LastPartfive";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface Offer {
    id: number;
    image: string[];
    location: string;
    people: number;
    hasGazar: boolean;
    price: string;
    className: string;
    class: string;
}

const OfferDetail: React.FC = () => {
    const [isMapOpen, setIsMapOpen] = useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [date, setDate] = useState<Value>(new Date());

    const toggleMap = () => setIsMapOpen(!isMapOpen);
    const toggleCalendar = () => setIsCalendarOpen(!isCalendarOpen);
    const { id } = useParams<{ id: string }>();
    const offer = bestOffers.find((o) => o.id === Number(id));
    const [currency, setCurrency] = useState<"AMD" | "USD" | "EUR" | "RUB">("AMD");
    const convertPrice = (priceAMD: number, currency: "AMD" | "USD" | "EUR" | "RUB") => {
        switch (currency) {
            case "USD":
            case "EUR":
                return (priceAMD / 430).toFixed(2) + "€";
            case "RUB":
                return (priceAMD / 4.5).toFixed(2) + "₽";
            default:
                return priceAMD + "Դ";
        }
    };

    if (!offer) return <h2 className="text-center text-red-500">Offer not found</h2>;

    return (
        <div>
            <div className="w-[1420px] border border-grey h-[86px] relative left-[70px] top-[50px] rounded-[20px] flex items-center justify-center" >

                <i className="fa-solid fa-location-dot text-orange-400 text-[20px] absolute left-[20px] top-[34px] "></i>
                <span className="absolute top-[24px] left-[40px] font-medium text-[25px]">{offer.location}</span>

                <div className="grid grid-rows-2 relative w-[150px] border-l border-r border-gray-200 left-[350px]">
                    <div className="w-[100px] flex justify-center">
                        <span>Price</span>
                    </div>
                    <div className="absolute w-[150px] flex justify-center">
                        <span className={offer.classtwo}>
                            {convertPrice(Number(offer.price.replace(/\D/g, "")), currency)}
                        </span>
                    </div>
                </div>


                <div className="grid grid-rows-2 relative w-[200px] left-[350px] ">
                    <div className="w-[150px] flex justify-center">
                        <span>Overnight price</span>
                    </div>
                    <div className="absolute w-[120px] flex justify-center">
                        <span className={offer.classtwo}>
                            {convertPrice(Number(offer.price.replace(/\D/g, "")), currency)}
                        </span>
                    </div>
                </div>

                <div className="absolute left-[1200px] top-[30px] flex gap-3">
                    <div
                        onClick={() => setCurrency("AMD")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "AMD" ? "bg-black text-white" : "bg-white"}`}
                    >
                        Դ
                    </div>
                    <div
                        onClick={() => setCurrency("USD")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "USD" ? "bg-black text-white" : "bg-white"}`}
                    >
                        <i className="fa-solid fa-dollar-sign"></i>
                    </div>
                    <div
                        onClick={() => setCurrency("EUR")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "EUR" ? "bg-black text-white" : "bg-white"}`}
                    >
                        <i className="fa-solid fa-euro-sign"></i>
                    </div>
                    <div
                        onClick={() => setCurrency("RUB")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "RUB" ? "bg-black text-white" : "bg-white"}`}
                    >
                        <i className="fa-solid fa-ruble-sign"></i>
                    </div>
                </div>

            </div >


            <div className="grid grid-cols-[810px_610px] gap-2 relative left-[60px] top-[100px] ">
                <div>
                    <img
                        src={offer.image[0]}
                        alt="Main"
                        className="w-full h-full object-cover rounded-lg"
                    />
                </div>

                <div className="grid grid-cols-2 grid-rows-2 gap-2">
                    {offer.image.slice(1, 5).map((img, idx) => (
                        <img
                            key={idx}
                            src={img}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover rounded-lg"
                        />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-[750px_600px] gap-[10px]">
                <div className="h-[450px] w-[710px] border border-black rounded-[20px] relative top-[120px] left-[60px] p-9 ">
                    <span className="font-medium text-[17px]">About offer</span>
                    <i className="fa-solid fa-hashtag text-orange-400 absolute top-[70px] left-[35px]"></i>
                    <span className="font-normal text-[14px] absolute top-[68px] left-[60px] ">Code</span>
                    <img className="absolute top-[95px] left-[32px]" src={icons.location} alt=" location" />
                    < span className="font-normal text-[14px] absolute left-[60px] top-[95px] ">  Address</span>
                    < p className="font-normal text-[14px] "></p>
                    < p className="font-normal text-[14px] "></p>
                    < p className="font-normal text-[14px] "></p>
                    < p className="font-normal text-[14px] "></p>
                    < p className="font-normal text-[14px] "></p>
                    <img className="absolute top-[130px] left-[30px] h-[300px] w-[670px]" src={icons.prod} alt="" />
                </div>

                <div className="relative top-[120px] left-[30px] w-[700px] bg-white rounded-2xl shadow-lg z-50 p-4">
                    < div className="flex justify-between items-center mb-3">
                        <h2 className="text-lg font-bold">Choose the days you want</h2>
                        <button onClick={toggleCalendar} className="text-gray-600 hover:text-orange-400">
                            ✕
                        </button>
                    </div>

                    <Calendar
                        onChange={setDate}
                        value={date}
                        calendarType="gregory"
                        prev2Label={null}
                        next2Label={null}
                        className="w-full rounded-[20px] h-[330px]"

                    />

                    <div className="flex justify-between items-center mt-4">
                        <span className="text-gray-700">
                            Selected:{" "}
                            {Array.isArray(date)
                                ? `${date[0]?.toDateString()} - ${date[1]?.toDateString()}`
                                : date?.toDateString()}
                        </span>

                    </div>
                </div>
            </div >
            <div className="w-[1420px] h-[650px] border border-black absolute top-[1400px] left-[60px] rounded-[20px] p-7 ">
                <img className="h-[550px] w-[900px] rounded-[20px]" src={icons.des} alt="" />
            </div>
            <div className="absolute top-[2000px]">
                <div className="h-[2px] w-[530px] bg-black relative left-[70px] top-[200px]"></div>
                <div className="absolute left-[620px] top-[170px] w-[400px] text-[40px] font-bold font-sans">
                    SIMILAR OFFERS
                </div>
                <div className="h-[2px] w-[500px] bg-black relative left-[960px] top-[200px]"></div>
                <div className="grid grid-cols-3 gap-6 mt-40 px-12 relative top-[150px]">
                    {bestOffers.map((offer) => (
                        <OfferCard key={offer.id} offer={offer} icons={icons} />
                    ))}
                </div>
            </div>
            <Footertree />
            <LastParttree />
        </div >
    );
};

export default OfferDetail;
