import firework from "../assets/firework.png";
import happ from "../assets/happ.png";
import rental from "../assets/rental.png";
import service from "../assets/servic.png";
import shooting from "../assets/shooting.png";
import star from "../assets/star.png";
import transfer from "../assets/transfer.png";


export interface serviceTypes {
    image: string;
    label: string;
    className?: string;
}
export const serviceTypes: serviceTypes[] = [
    { image: service, label: "Service", className: "nk8" }, // Service → Proffesion կկապենք
    { image: star, label: "Show", className: "nk8" },
    { image: happ, label: "Event", className: "nk8" },
    { image: firework, label: "Technics", className: "nk7" },
    { image: rental, label: "Daily rental property", className: "nk8" },
    { image: shooting, label: "Shooting", className: "nk8" },
    { image: transfer, label: "Transfer", className: "nk8" },
];