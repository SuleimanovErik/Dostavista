"use client";

import React, { useRef, useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useMapStore, BASE_CITY } from "../../lib/store/mapStore";
import LocationTracker from "../../features/LocationTracker";
import FlyToLocation from "../../features/FlyToLocation";

const center: [number, number] = [42.8141, 73.8481];

interface ClientMapProps {
  onSelect: (coords: [number, number], houseNumber: string) => void;
  fromCoords?: [number, number] | null; 
}

const ClientMap = ({ onSelect }: ClientMapProps) => {
  const {
    coords,
    addressData,
    manualInput,
    flyToCoords,
    inputError,
    setManualInput,
    setInputError,
    searchAddress,
    isLocationValid,
    setFlyToCoords,
  } = useMapStore();

  const [localSelectError, setLocalSelectError] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (!value.startsWith(BASE_CITY)) {
      value = BASE_CITY + value.replace(BASE_CITY, "").trimStart();
    }
    setManualInput(value);
    setInputError(false);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const selectionStart = input.selectionStart ?? 0;

    if (
      (e.key === "Backspace" || e.key === "ArrowLeft") &&
      selectionStart <= BASE_CITY.length
    ) {
      e.preventDefault();
      setTimeout(() => {
        input.setSelectionRange(BASE_CITY.length, BASE_CITY.length);
      }, 0);
    }

    if (e.key === "Enter") {
      searchAddress(manualInput);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.setSelectionRange(BASE_CITY.length, BASE_CITY.length);
      }
    }, 0);
  }, []);

  const handleSelect = () => {
    if (!isLocationValid) {
      setLocalSelectError(true);
      setTimeout(() => setLocalSelectError(false), 2000);
      return;
    }

    
    onSelect(coords, addressData.houseNumber);
    setManualInput(BASE_CITY);
    setFlyToCoords(null);
  };

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={center}
        zoom={15}
        className="w-full h-[100vh] z-10 rounded"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationTracker />
        {flyToCoords && <FlyToLocation coords={flyToCoords} />}
      </MapContainer>

      <div className="absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[48px] h-[48px] border-[2px] border-[#ff3d81] rounded-full"></div>
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#ff3d81]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#ff3d81]" />
      </div>

      <div className="transition-all duration-300 opacity-[0.85] absolute z-20 top-[calc(50%+36px)] left-1/2 -translate-x-1/2 bg-white px-3 py-2 text-sm rounded shadow-md text-center max-w-[90%]">
        {addressData.address}
        {addressData.houseNumber && (
          <div className="text-xs text-gray-500 mt-1">
            Номер дома: {addressData.houseNumber}
          </div>
        )}
        {addressData.address === "Адрес не найден" && (
          <div className="text-xs text-red-500 mt-1">
            Укажите точный адрес. Наведите на здание.
          </div>
        )}
      </div>

      {/* Поле ручного ввода */}
      <div className="w-[400px] flex justify-between p-[0,15px] absolute z-[999] top-4 left-1/2 -translate-x-1/2 bg-white p-2 rounded shadow flex max-[550px]:hidden">
        <input
          ref={inputRef}
          autoFocus
          type="text"
          value={manualInput}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          placeholder="Ленина 12"
          className={`w-[340px] px-2 py-1 text-sm border rounded ${
            inputError ? "border-red-500" : "border-gray-300"
          }`}
        />
        <button
          onClick={() => searchAddress(manualInput)}
          className="ml-2 bg-[#ff3d81] text-white px-3 py-1 rounded text-sm"
        >
          Найти
        </button>
      </div>

      <div className="flex justify-center">
        <div className="w-[70%] h-auto bg-white absolute bottom-4 z-[999] rounded-tl-[16px] rounded-tr-[16px] flex justify-center items-center max-[500px]:w-[98%]">
          <div className="flex justify-between items-center w-[90%] max-[500px]:justify-center">
            <p className="text-[23px] max-[500px]:hidden">
              Выберите адрес на карте
            </p>
            <div className="w-[17%] max-[700px]:w-[100%] flex justify-center">
              <button
                onClick={handleSelect}
                className={` z-[999] w-[800px] py-[10px] shadow m-[40px] text-[18px] cursor-pointer rounded-[5px] ${
                  localSelectError
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-[#ff3d81] hover:bg-[#ff2d71]"
                } text-white transition-colors duration-300 max-[700px]:w-[60%]`}
              >
                {localSelectError ? "Вне зоны" : "Выбрать"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientMap;
