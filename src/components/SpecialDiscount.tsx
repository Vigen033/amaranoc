import React from "react";

interface SaleItem {
    id: number;
    title: string;
    image: string;
}

interface SpecialDiscountProps {
    salesData: SaleItem[];
}

const SpecialDiscount: React.FC<SpecialDiscountProps> = ({ salesData }) => {
    return (
        <div>
            <div className="h-[2px] w-[450px] bg-black relative left-[70px] top-[60px]"></div>
            <div className="absolute left-[600px] top-[120px] text-[40px] font-bold font-sans">
                SPECIAL DISCOUNT
            </div>
            <div className="h-[2px] w-[450px] bg-black relative left-[1030px] top-[60px]"></div>

            <div className="grid grid-cols-3 gap-6 mt-40 px-10 relative top-[0px] left-[10px]">
                {salesData.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform"
                    >
                        <img src={item.image} alt={item.title} className="w-full h-auto" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SpecialDiscount;
