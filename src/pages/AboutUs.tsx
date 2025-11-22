import React, { useState, useEffect } from "react";
import Footerfour from "../components/footerfour";
import LastPartfour from "../components/LastPartfour";
const AboutUs: React.FC<{ onLogout: () => void; userEmail: string | null }> = ({
}) => {


    return (
        <div>
            <div className="w-full h-[400px] absolute top-[-105px]"><img src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Ffirst_image.jpg&w=1920&q=75" alt="" /></div>

            <div className="w-full h-[2000px] bg-white absolute top-[750px]">
                <div className="grid grid-cols-[820px_600px] gap-6 h-[700px] items-center">
                    <div className="flex justify-end items-center"><img className="rounded-[20px] w-[750px] h-[550px] " src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fabout_us.jpg&w=1920&q=75" alt="" /></div>
                    <div className="h-[550px] w-[600px] bg-[#FBFBFB] flex justify-end items-center rounded-[20px] relative shadow-[4px_4px_10px_rgba(0,0,0,0.05)]">
                        <div className="h-[2px] bg-black w-[20px] absolute top-[70px] left-[60px]"></div>
                        <div className=" text-[35px]    absolute top-[55px] left-[100px] leading-[28px] font-bold" >ABOUT US</div>
                        <div className="h-[2px] bg-black w-[240px] absolute top-[70px] left-[300px]"></div>
                        <p className="absolute left-[60px] top-[120px] text-[17px] font-medium text-[#101623] leading-relaxed">
                            Amaranoc.am is a story of trust, loyalty and striving<br />
                            for excellence. As the number one holiday home<br />
                            rental company, we offer you a wide and varied<br />
                            selection of luxury villas, cottages, villas and holiday<br />
                            homes; Our main mission is to serve our customers<br />
                            at the highest level by creating an atmosphere of<br />
                            comfort and luxury in each of our villas. Our<br />
                            dedication and attention to detail guarantees a<br />
                            memorable stay in the most wonderful summer<br />
                            houses in Armenia.</p>

                    </div>
                </div>
                <div className="grid grid-cols-[570px_820px] gap-6 h-[700px] items-center justify-center absolute left-[60px] top-[630px] ">
                    <div className="h-[550px] w-[600px] bg-[#FBFBFB] flex justify-end items-center rounded-[20px] relative shadow-[4px_4px_10px_rgba(0,0,0,0.05)]">
                        <div className="h-[2px] bg-black w-[20px] absolute top-[70px] left-[60px]"></div>
                        <div className=" text-[35px]    absolute top-[55px] left-[100px] leading-[28px] font-bold" >OUR TEAM</div>
                        <div className="h-[2px] bg-black w-[240px] absolute top-[70px] left-[300px]"></div>
                        <p className="absolute left-[60px] top-[120px] text-[17px] font-medium text-[#101623] leading-relaxed">
                            Our professional team of around 20 professionals<br />
                            perform their work with brilliant skill to satisfy the<br />
                            needs of even the most demanding client. Thanks<br />
                            to our invaluable experience in the field, our goal is<br />
                            to create unforgettable moments for our guests.<br />
                            We don't just create entertainment, we create<br />
                            stories and every mansion (that you see on our<br />
                            website) is a part of that story. Expanding day by<br />
                            day, we strive to set the latest standards in the<br />
                            industry and most importantly we take clear and<br />
                            steady steps day by day. moving forward, improving<br />
                            the service industry in our country, making luxury<br />
                            homes accessible to all.<br />


                        </p>

                    </div>
                    <div className="flex justify-center items-center"><img className="rounded-[20px] w-[750px] h-[550px] " src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fteam.jpg&w=1920&q=75" alt="" /></div>

                </div>
            </div >
            <div className="w-full h-[400px] relative top-[2000px]"><img src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fsecond.jpg&w=1920&q=75" alt="" /></div>
            <div className="w-full h-[2000px] bg-white relative top-[2470px] ">
                <div className="grid grid-cols-[820px_600px] gap-6 h-[700px] items-center">
                    <div className="flex justify-end items-center"><img className="rounded-[20px] w-[750px] h-[550px] " src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Famaranoc.jpg&w=1920&q=75" alt="" /></div>
                    <div className="h-[550px] w-[600px] bg-[#FBFBFB] flex justify-end items-center rounded-[20px] relative shadow-[4px_4px_10px_rgba(0,0,0,0.05)]">
                        <div className=" text-[35px]    absolute top-[15px] left-[60px]  font-bold leading-snug">WHY COOPERATE WITH AMARANOC.AM</div>
                        <p className="absolute left-[60px] top-[120px] text-[17px] font-medium text-[#101623] leading-relaxed h-[400px] overflow-auto w-[450px]">

                            Choosing Amaranoc.am guarantees a high level of luxury, personalized service and, of course, a sustainable partnership built on trust. Our high pursuit and commitment to excellence, a wide selection of exclusive offers and meticulous attention to the preferences of each of our guests set us apart from everyone else in the industry: making it a leader; We offer quality and create a high sense of comfort that exceeds all your expectations; We value the trust of our partners and our customers. That trust is the foundation of our company. We are deeply committed to the idea that every moment spent in our villas should be special. The trust of our partners and customers is our most important value and the highest level of service is our common goal.
                        </p>

                    </div>
                </div>
                <div className="grid grid-cols-[820px_600px] gap-6 h-[700px] items-center justify-center absolute top-[1250px] left-[20px]">
                    <div className="flex justify-center items-center"><img className="rounded-[20px] w-[750px] h-[500px] " src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fmarketing.jpg&w=1920&q=75" alt="" /></div>

                    <div className="h-[500px] w-[600px] bg-[#FBFBFB] flex justify-end items-center rounded-[20px] relative shadow-[4px_4px_10px_rgba(0,0,0,0.05)]">
                        <div className="h-[2px] bg-black w-[20px] absolute top-[70px] left-[60px]"></div>
                        <div className=" text-[35px]    absolute top-[55px] left-[100px] leading-[28px] font-bold" >MARKETING</div>
                        <div className="h-[2px] bg-black w-[240px] absolute top-[70px] left-[330px]"></div>
                        <p className="absolute left-[60px] top-[120px] text-[17px] font-medium text-[#101623] leading-relaxed">
                            At Amaranoc.am, we recognize the key role of<br />
                            marketing in the summer home rental industry;<br />
                            Our strategic marketing initiatives include exclusive<br />
                            partnerships and highlight the unique features of<br />
                            our summer homes; Our professional marketing<br />
                            team of 10 professionals works with high<br />
                            responsibility and dedication so that you are always<br />
                            the first to be informed about the best offers.<br />


                        </p>

                    </div>

                </div>
                <div className="grid grid-cols-[570px_820px] gap-6 h-[700px] items-center relative left-[60px] top-[-50px] ">
                    <div className="h-[550px] w-[600px] bg-[#FBFBFB] flex justify-end items-center rounded-[20px] relative shadow-[4px_4px_10px_rgba(0,0,0,0.05)]">
                        <div className="h-[2px] bg-black w-[20px] absolute top-[70px] left-[60px]"></div>
                        <div className=" text-[35px]    absolute top-[55px] left-[100px] leading-[28px] font-bold" >OUR HISTORY</div>
                        <div className="h-[2px] bg-black w-[200px] absolute top-[70px] left-[350px]"></div>
                        <p className="absolute left-[60px] top-[120px] text-[17px] font-medium text-[#101623] leading-relaxed">
                            Amaranoc.am was founded on July 1, 2023, and<br />
                            since that day we have not stopped surprising our<br />
                            customers and satisfying our partners. We are<br />
                            proud that this project is the result of the joint<br />
                            efforts of our entire team and is a Hasce The most<br />
                            important part of the .am real estate company.<br />
                            Each step has strengthened our founding<br />
                            principles and propelled us to become a name that<br />
                            everyone trusts. And if you are here, have faith that<br />
                            there is more to come.</p>

                    </div>
                    <div className="flex justify-end items-center"><img className="rounded-[20px] w-[750px] h-[550px] " src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fhistory.jpg&w=1920&q=75" alt="" /></div>

                </div>

            </div>

            <div className="w-full h-[400px] relative top-[2430px]"><img src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fthird.jpg&w=1920&q=75" alt="" /></div>

            <div className="h-[1px] bg-black w-[590px] relative top-[3150px] left-[60px]"></div>
            <span className=" text-[35px]    relative top-[3130px] left-[700px] leading-[28px] font-bold">REVIEWS</span>
            <div className="h-[1px] bg-black w-[590px] relative top-[3115px] left-[890px]"></div>

            <div className="relative top-[3200px] left-[60px]">
                <div className="h-[40px] w-[40px] bg-purple-800  rounded-full flex justify-center items-center text-[19px] text-white">J</div>
                <span className="font-medium absolute left-[50px] top-[10px] ">Anna</span>
                <span className="absolute top-[50px]">⭐⭐⭐⭐⭐</span>
                <span className="absolute top-[74px]">❤️❤️❤️</span>

            </div>
            <div className="relative top-[3160px] left-[400px]">
                <div className="h-[40px] w-[40px] bg-sky-400  rounded-full flex justify-center items-center text-[19px] text-white">J</div>
                <span className="font-medium absolute left-[50px] top-[10px] ">Vahag Vahag</span>
                <span className="absolute top-[50px]">⭐⭐⭐⭐⭐</span>
                <span className="absolute top-[84px] w-[300px] font-medium text-[15px]">Shat goh enq spasarkumic noric kdimenq anpayman, arandzin shnorhakalutyun Covinarin</span>

            </div>
            <div className="relative top-[3120px] left-[800px]">
                <div className="h-[40px] w-[40px]  rounded-full flex justify-center items-center text-[19px] text-white"><img className='h-[40px] w-[40px]  rounded-full' src="https://amaranoc.am/_next/image?url=https%3A%2F%2Fapi.amaranoc.am%2F1706029610884--0.722063253576049image.webp&w=1920&q=75" alt="" /></div>
                <span className="font-medium absolute left-[50px] top-[10px] ">Serob Samsoni</span>
                <span className="absolute top-[50px]">⭐⭐⭐⭐⭐</span>
                <span className="absolute top-[84px] w-[300px] font-medium text-[15px]">Շատ ապրեք։ Լավագույն թիմնա , իր պրոֆեսիոնալ աշխատում են ։ Մեր հյուրատները լցնում են շատ ցիվիլ հաճախորդներով։ Հատուկ ուզում եմ Ծովինարին ասեմ Բռավոոո՝ գրագետ աշխատանքի համար։</span>

            </div>
            <div className="relative top-[3080px] left-[1200px]">
                <div className="h-[40px] w-[40px]  rounded-full flex justify-center items-center text-[19px] text-white"><img className='h-[40px] w-[40px]  rounded-full' src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png" alt="" /></div>
                <span className="font-medium absolute left-[50px] top-[10px] ">Ani Arzumanyan


                </span>
                <span className="absolute top-[50px]">⭐⭐⭐⭐⭐</span>
                <span className="absolute top-[84px] w-[300px] font-medium text-[15px]">
                    Сдали наш дом имеем отличный результат, очень довольны !!:)</span>

            </div>
            <Footerfour />
            <LastPartfour />
        </div >
    );
};

export default AboutUs;
