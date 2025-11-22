// types/offer.ts
export interface Offer {
    id: number;
    image: string | string[]; // Can be either string or string array
    location: string;
    people: number;
    hasGazar: boolean;
    price: string;
    className: string;
    class: string;
}