import React from "react";
import { proffesionData, ProfessionType } from "../data/proffesion"; // << նույն folder

const Proffesion: React.FC = () => (
    <div className="grid grid-cols-[460px_460px_460px] grid-rows-2 gap-[20px] relative top-[20px] left-[70px]">
        {proffesionData.map((prof: ProfessionType, index: number) => (
            <div key={index} className="h-[500px] border rounded-[20px] relative  shadow-[4px_4px_10px_rgba(0,0,0,0.25)]">
                <img className="rounded-[20px]" src={prof.image} alt={prof.title} />
                <span className="text-[17px] font-medium relative top-[5px] left-[5px]">{prof.title}</span>
                <p className="text-[16px] font-normal relative left-[5px] top-[10px]">{prof.description}</p>
                <span className="relative top-[50px] left-[40px] text-[20px] leading-[28px] font-normal tracking-normal text-[#585e6d] font-impact">{prof.price}</span>
                <img src={prof.icon} className="relative top-[15px] left-[5px]" alt="icon" />
                <button className="h-[40px] w-[100px] border border-orange-400 rounded-[50px] relative left-[350px] top-[-15px]">Reserve</button>
            </div>
        ))}
    </div>
);

export default Proffesion;
