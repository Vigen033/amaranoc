import React from "react";
import nkar from "../assets/Screenshot 2025-07-07 203347.png";

interface FooterProps {
  columns: number;
}

const Footer: React.FC<FooterProps> = ({ columns }) => {
  const topPosition = columns === 2 ? 2100 : 1350;

  return (
    <div className="relative h-[600px] w-[1550px]" style={{ top: `${topPosition}px` }}>
      <img className="nkar2" src={nkar} alt="Footer" />
    </div>
  );
};

export default Footer;
