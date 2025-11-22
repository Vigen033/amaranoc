// import React, { useState } from "react";
// import { serviceTypes } from "../data/ServiceTypes";

// import Show from "./Show";
// import Event from "./Event";
// import Technics from "./Technics";
// import Daily from "./Daily";
// import Shooting from "./Shooting";
// import Transfer from "./Transfer";

// const ServiceTypesList: React.FC = () => {
//     const [activeCategory, setActiveCategory] = useState<string | null>(null);

//     const renderCategory = () => {
//         switch (activeCategory) {
//             case "Show":
//                 return <Show />;
//             case "Event":
//                 return <Event />;
//             case "Technics":
//                 return <Technics />;
//             case "Daily rental property":
//                 return <Daily />;
//             case "Shooting":
//                 return <Shooting />;
//             case "Transfer":
//                 return <Transfer />;
//             default:
//                 return null;
//         }
//     };

//     return (
//         <div>
//             {/* Service icons */}
//             <div className="relative top-[30px] left-[70px] h-[100px] w-[1410px] border-t border-b border-[#E5E7EB] flex overflow-x-auto whitespace-nowrap gap-[220px] right-[70px] scrollbar-none">
//                 {serviceTypes.map((service, index) => (
//                     <div
//                         key={index}
//                         className="items-center grid justify-center grid-rows-[40px_50px] cursor-pointer"
//                         onClick={() => setActiveCategory(service.label)}
//                     >
//                         <div className="grid justify-center items-center">
//                             <img src={service.image} alt={service.label} className="w-[55px] h-[40px]" />
//                         </div>
//                         <p className="grid justify-center items-center">{service.label}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Active category */}
//             <div className="mt-10">{renderCategory()}</div>
//         </div>
//     );
// };

// export default ServiceTypesList;
import React from "react";
import { serviceTypes } from "../data/ServiceTypes";

interface ServiceTypesListProps {
    setActiveCategory: (category: string) => void;
    activeCategory: string;
}

const ServiceTypesList: React.FC<ServiceTypesListProps> = ({
    setActiveCategory,
    activeCategory,
}) => {
    return (
        <div className="relative top-[30px] left-[70px] h-[100px] w-[1410px] border-t border-b border-[#E5E7EB] flex overflow-x-auto whitespace-nowrap gap-[200px] right-[70px] scrollbar-none">
            {serviceTypes.map((service, index) => (
                <div
                    key={index}
                    className={`items-center grid justify-center grid-rows-[40px_50px] cursor-pointer 
            ${activeCategory === service.label ? "opacity-100" : "opacity-100"}`}
                    onClick={() => setActiveCategory(service.label)}
                >
                    <div className="grid justify-center items-center">
                        <img
                            src={service.image}
                            alt={service.label}
                            className="w-[55px] h-[40px]"
                        />
                    </div>
                    <p className="grid justify-center items-center">{service.label}</p>
                </div>
            ))}
        </div>
    );
};

export default ServiceTypesList;
