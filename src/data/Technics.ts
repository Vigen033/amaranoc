import pitakIcon from "../assets/pitak.png";

export interface TechnicsItem {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const TechnicsData: TechnicsItem[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1725722472736--0.09950637526125772image.webp&w=1920&q=75",
        title: "Heavy smoke",
        description: "The best heavy smoke that will make your event even more stealthy and memorable. Our equipment is able to spread high-quality smoke with maximum surface area and high",
        price: "30,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1725723065500--0.9235019901431423image.webp&w=1920&q=75",
        title: "Fireworks service",
        description: "Fireworks service offers brilliant and definitely memorable fireworks in a special way for every event. Our team organizes all the necessary processes, from preparatory",
        price: "30,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1725723989251--0.9080294603522698image.webp&w=1920&q=75",
        title: "Cool fireworks",
        description: "Cool fireworks service offers a great, safe and extraordinary event solution with no fire or smoke. This service uses special pyrotechnic equipment that creates beautiful visual",
        price: "30,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726041202793--0.7905783613949644image.webp&w=1920&q=75",
        title: "Projector",
        description: "To make your events more comfortable and efficient, we provide projectors of different quality and sizes. We also carry out installation. The price may change depending on",
        price: "15,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1726043750271--0.9652871581106086image.webp&w=1920&q=75",
        title: "Speaker",
        description: "To achieve the musical advantage of your event, we offer a service of renting high-quality players on a daily basis. The price may vary depending on the size and quality of the",
        price: "15,000 ֏",
        icon: pitakIcon,
    },
];
