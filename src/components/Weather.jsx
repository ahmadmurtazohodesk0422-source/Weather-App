import React, { useState } from "react";
import Search from "../assets/search.png";
import Sun from "../assets/cloud.png";
import Humidity from "../assets/humidity.png";
import Wind from "../assets/wind.png";



const Weather = () => {
  const [city, setCity] = useState(""); // User input
  const [weather, setWeather] = useState(null); // API data
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!city) return; // Prevent empty search
    try {
      setLoading(true);
      const url = `https://api.weatherapi.com/v1/current.json?key=4f4c106ccbc543858ac181506260804&q=${city}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.error) {
        alert(data.error.message || "Something went wrong!");
        setWeather(null);
        return;
      }

      setWeather(data); // Update with real data
    } catch (err) {
      alert("Something went wrong!");
      console.error(err);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col justify-center items-center rounded-xl place-self-center p-9 bg-gradient-to-r from-[#2f4680] to-[#500ae4]">
      {/* 🔵 Loader Overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl z-50">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Search Weather Input */}
      <div className="flex flex-col items-center justify-center">
        <div className="flex items-center gap-3 w-[352px]">
          <input
            className="w-full h-14 border-none outline-none rounded-4xl pl-6 text-[#626262] bg-[#ebfffc] text-[18px]"
            type="text"
            placeholder="Search"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") search();
            }}
          />
          <div
            onClick={search}
            className="w-[64px] p-[10px] bg-[#ebfffc] rounded-full cursor-pointer"
          >
            <img src={Search} alt="search icon" />
          </div>
        </div>
      </div>

      {/* Sun Weather Image */}
      <div className="flex flex-col items-center justify-center">
        <div className="w-[150px] mt-6 mb-6">
          <img src={Sun} alt="" />
        </div>

        <div className="text-white text-[80px] leading-24">
          <p>{weather ? `${weather.current.temp_c}°c` : "--°c"}</p>
        </div>
      </div>

      <div className="text-white text-[40px]">
        <p>{weather ? weather.location.name : "City"}</p>
      </div>

      {/* Humidity and Wind */}
      <div className="flex justify-between w-[352px] items-center mt-10 gap-10">
        <div className="flex items-start gap-3 w-full">
          <div>
            <img className="w-7" src={Humidity} alt="" />
          </div>

          <div className="flex flex-col gap-1">
            <div className="text-white text-2xl">
              <p>{weather ? `${weather.current.humidity} %` : "-- %"}</p>
            </div>
            <div className="block text-md">
              <span className="text-white">Humidity</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 w-full">
          <div>
            <img className="w-7" src={Wind} alt="" />
          </div>

          <div className="flex flex-col gap-1">
            <div className="text-white text-2xl">
              <p>{weather ? `${weather.current.wind_kph} km/h` : "-- km/h"}</p>
            </div>
            <div className="block text-md">
              <span className="text-white">Wind Speed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
