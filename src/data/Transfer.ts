import pitakIcon from "../assets/pitak.png";

export interface TransferItem {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const TransferData: TransferItem[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726046665759--0.6176706265260881image.webp&w=1920&q=75",
        title: "Transfer",
        description: "We provide high-quality vehicles, ensuring the comfort and safety of your journey. The cars are clean and in good condition. Prices may change depending on the type of",
        price: "20,000֏",
        icon: pitakIcon,
    },


];
