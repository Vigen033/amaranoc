import React from "react";
import { TechnicsData } from "../data/Technics";

const Technics: React.FC = () => (
    <div className="grid grid-cols-[460px_460px_460px] grid-rows-2 gap-[20px] relative top-[20px] left-[70px]">
        {TechnicsData.map((item, index) => (
            <div key={index} className="h-[500px] rounded-[20px] relative shadow-[4px_4px_10px_rgba(0,0,0,0.25)]">
                <div key={index} className="h-[500px] border rounded-[20px] relative">
                    <img src={item.image} alt={item.title} className="rounded-[20px] h-[300px] w-[460px]" />
                    <span className="text-[17px] font-medium relative top-[5px] left-[5px]">{item.title}</span>
                    <p className="text-[16px] font-normal relative left-[5px] top-[10px]">{item.description}</p>
                    <span className="absolute bottom-[5px] left-[40px] text-[20px] leading-[28px] font-normal tracking-normal text-[#585e6d] font-impact">{item.price}</span>
                    <img src={item.icon} className="absolute bottom-[8px] left-[5px]" alt="icon" />
                    <button className="h-[40px] w-[100px] border border-orange-400 rounded-[50px] absolute left-[350px] bottom-[5px]">Reserve</button>

                </div>
            </div>
        ))}
    </div>
);

export default Technics;
