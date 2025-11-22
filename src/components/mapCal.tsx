import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const MapCal: React.FC = () => {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [date, setDate] = useState<Value>(new Date());

  const toggleMap = () => setIsMapOpen(!isMapOpen);
  const toggleCalendar = () => setIsCalendarOpen(!isCalendarOpen);

  return (
    <div>
      <div
        className="absolute top-[120px] left-[450px] h-[45.2px] w-[108px] border rounded-[40px] grid grid-cols-[54px_54px] items-center cursor-pointer"
        onClick={toggleMap}
      >
        <div className="relative left-[20px]">Map</div>
        <div className="relative left-[10px]">
          <i className="fa-regular fa-map"></i>
        </div>
      </div>

      {isMapOpen && (
        <div className="absolute top-[180px] left-[450px] w-[400px] h-[300px] bg-white rounded-2xl shadow-lg z-50 p-4">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold">Map</h2>
            <button onClick={toggleMap} className="text-gray-600 hover:text-black">
              ✕
            </button>
          </div>
          <div className="w-full h-[250px]  flex items-center justify-center">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d195167.66663304486!2d44.32375556992945!3d40.15353600640724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406aa2dab8fc8b5b%3A0x3d1479ae87da526a!2z1LXWgNaH1aHVtg!5e0!3m2!1shy!2sam!4v1756504734840!5m2!1shy!2sam" className="w-[400px] h-[200px]" ></iframe>
          </div>
        </div >
      )
      }

      <div
        className="absolute top-[120px] left-[570px] h-[45.2px] w-[45.2px] border rounded-[40px] grid justify-center items-center cursor-pointer"
        onClick={toggleCalendar}
      >
        <i className="fa-regular fa-calendar"></i>
      </div>

      {
        isCalendarOpen && (
          <div className="absolute top-[180px] left-[450px] w-[400px] bg-white rounded-2xl shadow-lg z-50 p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold">Choose the days you want</h2>
              <button onClick={toggleCalendar} className="text-gray-600 hover:text-black">
                ✕
              </button>
            </div>

            <Calendar
              onChange={setDate}
              value={date}
              calendarType="gregory"
              prev2Label={null}
              next2Label={null}
            />

            <div className="flex justify-between items-center mt-4">
              <span className="text-gray-700">
                Selected:{" "}
                {Array.isArray(date)
                  ? `${date[0]?.toDateString()} - ${date[1]?.toDateString()}`
                  : date?.toDateString()}
              </span>
              
              <button
                onClick={toggleCalendar}
                className="bg-orange-500 text-white rounded px-4 py-1 hover:bg-orange-600"
              >
                Confirm
              </button>
            </div>
          </div>
        )
      }
    </div >
  );
};

export default MapCal;
