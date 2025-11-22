import pitakIcon from "../assets/pitak.png";

export interface ShowType {
    image: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export const showData: ShowType[] = [
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724333364490--0.6874775885987816image.webp&w=1920&q=75",
        title: "DJ",
        description: "The stars of our events are the DJs who create a unique atmosphere and entertainment. The DJs of Amaranoc.am master their musical repertoire, which can satisfy every",
        price: "50,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724334734516--0.3032056818160267image.webp&w=1920&q=75",
        title: "Singer",
        description: "Our singers, with their amazing voice and talent, will create a unique atmosphere. Immerse yourself in the world of sounds and rhythms, enjoying the indescribable pleasure ",
        price: "150,000 ֏",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724336474729--0.7810543034069704image.webp&w=1920&q=75",
        title: "Fire Show",
        description: "The fire show will create a bright and wonderful entertainment that will always be imprinted in your memory. Mastering the art of playing with fire, our",
        price: "50000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724338250161--0.20494831224542853image.webp&w=1920&q=75",
        title: "Violinist",
        description: "Our talented musicians will create a unique atmosphere that will fill your event with musical wonders, from classical sounds to modern hits. Accompanied by melodies, you will",
        price: "80000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724341573344--0.7918482283071524image.webp&w=1920&q=75",
        title: "Animator",
        description: "Our animators players will always find a way to delight your guests and decorate your event with contests.",
        price: "15000Դ",
        icon: pitakIcon,
    },
    {
        image: "https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1724345942719--0.8853509893461255image.webp&w=1920&q=75",
        title: "Magician",
        description: "Every magician's performance, whether it's crazy shimmering magic, intricate freshness or flexible technique, is always distinguished by exclusivity. He creates",
        price: "60000Դ",
        icon: pitakIcon,
    },

];
