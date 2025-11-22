import pitakIcon from "../assets/pitak.png";

export interface EventType {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const eventData: EventType[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724354544378--0.6598089632874184image.webp&w=1920&q=75",
        title: "Engagement ceremony",
        description: "An engagement ceremony is a special moment in a couple's life. Our company organizes an engagement ceremony that creates magical moments for lovers. Our",
        price: "500,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724361248407--0.36711332876830927image.webp&w=1920&q=75",
        title: "Organizing birthday parties",
        description: "Amaranoc.am is your reliable partner in organizing birthday parties.We specialize in creating unforgettable events that emphasize the uniqueness and individuality of",
        price: "150,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724359541230--0.027714150656094505image.webp&w=1920&q=75",
        title: "Bridge's room designe",
        description: "Our team of designers and stylists will help you decorate the bride's room, taking into account your preferences and individuality, they will give the room elegance and luxury",
        price: "80,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724361086474--0.7968698807367636image.webp&w=1920&q=75",
        title: "Design of photo zones",
        description: "Amaranoc.am is your guide in creating unique and memorable photo zones.We specialize in creating photo zones that will be a great addition to your event.",
        price: "40,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724362333688--0.9147879453964904image.webp&w=1920&q=75",
        title: "Gender Party",
        description: "Realizing the importance of the event, our creative team is ready to completely organize this beautiful day, making it unforgettable. We will help you with planning, decorating,",
        price: "180,000 ֏",
        icon: pitakIcon,
    },

];
