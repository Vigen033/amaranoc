import pitakIcon from "../assets/pitak.png";

export interface ShootingItem {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const ShootingData: ShootingItem[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726045632835--0.6404655108118316image.webp&w=1920&q=75",
        title: "Photo shoot",
        description: "We are pleased to offer a professional photo shooting service. Our goal is to make your event or project happen in a bold and creative environment without any technical",
        price: "20,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726045956349--0.40971954076083006image.webp&w=1920&q=75",
        title: "Video shooting",
        description: "Your videos will get high quality and professional touch with our video capture service. Increase the quality of your videos without a big investment. The cost may change",
        price: "35,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726046177472--0.6775833503340363image.webp&w=1920&q=75",
        title: "Shooting with a drone",
        description: "Give your projects unparalleled visual quality with our professional drones. We offer drone photography armed with the latest technology, which provides unprecedented",
        price: "25,000 ֏",
        icon: pitakIcon,
    },

];
