import { useState, FC } from "react";

const GiftCardSelector: FC = () => {
    const [selectedAmount, setSelectedAmount] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [name, setName] = useState<string>("");
    const [phone, setPhone] = useState<string>("");

    const amounts: string[] = ["50,000Դ", "60,000Դ", "70,000Դ", "80,000Դ", "90,000Դ", "100,000Դ"];

    const handleOrder = () => {
        if (!selectedAmount) {
            alert("Please select an amount first.");
            return;
        }
        setIsModalOpen(true);
    };

    const handleConfirm = () => {
        if (!name || !phone) {
            alert("Please enter your name and phone.");
            return;
        }

        console.log("Confirmed order:", {
            amount: selectedAmount,
            name,
            phone,
        });

        setIsModalOpen(false);
        setName("");
        setPhone("");
        setSelectedAmount(null);
    };

    return (
        <div className="p-5">
            <div className="grid grid-cols-3 grid-rows-2 gap-3 ">
                {amounts.map((amount, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedAmount(amount)}
                        className={`h-[45px] w-[120px] border border-white rounded-[50px] text-[17px] font-bold transition-all duration-200
              ${selectedAmount === amount ? "bg-white text-black" : "text-white"}
              ${index >= 3 ? "relative top-[0px]" : ""}`}
                    >
                        {amount}
                    </button>
                ))}
            </div>

            <button
                onClick={handleOrder}
                className="h-[40px] w-[100px] bg-[rgb(253,153,58)] rounded-[50px] relative left-[145px] text-white font-medium mt-5"
            >
                order
            </button>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                    <div className="bg-white w-[550px] h-[600px] p-6 rounded-[20px] shadow-lg relative">
                        <h2 className="text-[16px] font-semibold mb-4">gift card</h2>
                        <p className="mb-4 text-[16px] text-black">
                            Submit a gift card purchase request by entering your name and phone number.
                        </p>

                        <input
                            type="text"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-2 border rounded-[10px] mb-3"
                        />

                        <div className="flex gap-2 mb-3">
                            <div className="p-2 border rounded-[10px] bg-gray-100">+374 🇦🇲</div>
                            <input
                                type="text"
                                placeholder="Phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="flex-1 p-2 border rounded-[10px]"
                            />
                        </div>

                        <div className="flex justify-between items-center border-t pt-4 mt-4 relative top-[300px] ">
                            <div className="text-orange-500 font-bold">{selectedAmount}</div>
                            <button
                                onClick={handleConfirm}
                                className="bg-orange-400 text-white px-4 py-1.5 rounded-full hover:bg-orange-500"
                            >
                                Confirm
                            </button>
                        </div>

                        <button
                            className="absolute top-2 right-3 text-gray-500 text-xl"
                            onClick={() => setIsModalOpen(false)}
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GiftCardSelector;
