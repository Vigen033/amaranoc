import React, { useState } from "react";
import ServiceTypesList from "../components/ServiceTypesList";
import Proffesion from "../components/Proffesion";

import Show from "../components/Show";
import Event from "../components/Event";
import Technics from "../components/Technics";
import Daily from "../components/Daily";
import Shooting from "../components/Shooting";
import Transfer from "../components/Transfer";
import Footertree from "../components/footertree";
import LastParttree from "../components/LastParttree";

interface ServicesProps {
    onLogout: () => void;
    userEmail: string | null;
}

const serviceComponents: Record<string, React.FC> = {
    Service: Proffesion,
    Show,
    Event,
    Technics,
    "Daily rental property": Daily,
    Shooting,
    Transfer,
};

const Services: React.FC<ServicesProps> = ({ onLogout, userEmail }) => {
    const [activeCategory, setActiveCategory] = useState<string>("Service");

    const ActiveComponent = activeCategory ? serviceComponents[activeCategory] : null;

    return (
        <div>


            <ServiceTypesList
                setActiveCategory={setActiveCategory}
                activeCategory={activeCategory}
            />

            <div className="mt-10">
                {ActiveComponent && <ActiveComponent />}
            </div>
            <Footertree />
            <LastParttree />
        </div>
    );
};

export default Services;
