import pitakIcon from "../assets/pitak.png";

export interface DailyItem {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const DailyData: DailyItem[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726042244507--0.7876617191172142image.webp&w=1920&q=75",
        title: "Tableware",
        description: "To make your events more comfortable and stylish, we offer tableware services for a daily fee. Different shaped and similar bowls, spoons, forks and everything necessary for a",
        price: "100 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726042865918--0.08492032329777777image.webp&w=1920&q=75",
        title: "Table and chairs",
        description: "Our daily furniture rental service allows you to rent high quality tables and chairs according to your needs.",
        price: "5,000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726045237838--0.5117936535743877image.webp&w=1920&q=75",
        title: "Tent",
        description: "Our tents match any event and are a great solution for protection from any weather. It will make your event venue more beautiful and stylish. Prices may vary depending on",
        price: "20,000Դ",
        icon: pitakIcon,
    }
]

