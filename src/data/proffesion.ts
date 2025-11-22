import pitakIcon from "../assets/pitak.png";

export interface ProfessionType {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const proffesionData: ProfessionType[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724331775249--0.16594454212797016image.webp&w=1920&q=75",
        title: "Waiter",
        description: "Each waiter can serve 15-20 people. The cost of the service depends on the venue of the event. Our experienced waiters will help you organize your event. With excellent",
        price: "20000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724330468263--0.5829426973721912image.webp&w=1920&q=75",
        title: "Barmen",
        description: "Our professional barmens have the skills to prepare different types of drinks. Our barmens are responsible for providing high-quality service to customers sitting at the",
        price: "25000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724331582281--0.8016246618454268image.webp&w=1920&q=75",
        title: "Chef",
        description: "The cost depends on the number of people at the event and the menu of dishes. With rich experience and talent, our chefs create amazing combinations of flavors and",
        price: "35000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724346434036--0.5362400594372552image.webp&w=1920&q=75",
        title: "Master of ceremonies",
        description: "In this section, we will try to help you in choosing a master of ceremonies, because only a real master of ceremonies can create a wonderful and festive atmosphere with his",
        price: "60000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1725721755318--0.3513684578103693image.webp&w=1920&q=75",
        title: "Foam Party",
        description: "Our foam is made from anti-allergic raw materials, it is harmless to children, animals and plants. Both transparent and colored foam are available. The total duration is up to",
        price: "26900Դ",
        icon: pitakIcon,
    },
];
