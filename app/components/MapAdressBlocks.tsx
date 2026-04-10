"use client";

import React from "react";
import { Input, Typography } from "antd";
import dynamic from "next/dynamic";

import { PhoneInput } from "@/features/PhoneInput";
import { useOrderStore } from "@/lib/store/orderStore";

const ClientMap = dynamic(() => import("./ClientMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] bg-gray-100 rounded-lg animate-pulse" />
  ),
});

export const MapAddressBlocks = () => {
  const {
    fromAddress,
    toAddress,
    fromHouseNumber,
    toHouseNumber,
    fromApartment,
    toApartment,
    fromPhoneNumber,
    toPhoneNumber,
    fromValid,
    toValid,
    showMap,
    activeInput,
    setField,
    handleOpenMap,
    handleSelectCoords,
    validateAddress,
    validationErrors,
    wasSubmitted,
  } = useOrderStore();

  const handleFromChange = (value: string) => {
    setField("fromAddress", value);
    validateAddress(value, "from");
  };

  const handleToChange = (value: string) => {
    setField("toAddress", value);
    validateAddress(value, "to");
  };

  return (
    <>
      <div className="flex flex-col gap-[25px] w-full">
        <div className="flex justify-center">
          <div className="w-[8px] bg-[#ff3d81] rounded-l-md" />
          <div className="w-[55.5%] bg-white rounded-[4px] shadow-sm max-[1247px]:w-[69.5%] max-[882px]:w-[79%] max-[768px]:w-[97%] max-[390px]:w-full">
            <div className="ml-[10px] mt-[10px] flex items-center gap-[5px]">
              <div className="w-[22px] h-[22px] rounded-full border border-[#ff3d81] text-[12px] text-[#ff3d81] flex items-center justify-center">
                1
              </div>
              <span className="text-[16px]">Откуда</span>
            </div>

            <div className="flex flex-col p-[20px] gap-[8px]">
              <Input
                value={fromAddress}
                onChange={(e) => handleFromChange(e.target.value)}
                placeholder="Покровка, 11"
                style={{ fontSize: "16px", fontWeight: "500", marginBottom: "8px", padding: "0", borderColor: !fromValid || validationErrors.fromAddress ? "red" : undefined, }}
                prefix={
                  <div className="flex items-center h-full">
                    <img
                      src="/mapIcon.svg"
                      alt="mapIcon"
                      className="w-[38px] rounded-l-[4px] cursor-pointer"
                      onClick={() => handleOpenMap("from")}
                    />
                  </div>
                }
              />

              <div className="flex items-center gap-[13px]">
                <div>
                  <p>Номер дома</p>
                  <Input
                    value={fromHouseNumber}
                    onChange={(e) =>
                      setField("fromHouseNumber", e.target.value)
                    }
                    style={{ width: "100px", height: "36px", borderColor: validationErrors.fromHouseNumber ? "red" : undefined, }}
                  />
                </div>
                <div>
                  <p>Кв/офис</p>
                  <Input
                    value={fromApartment}
                    onChange={(e) => setField("fromApartment", e.target.value)}
                    style={{ width: "100px", height: "36px" }}
                  />
                </div>
              </div>

              <div className="flex justify-between w-full max-[390px]:flex-col max-[768px]:flex-col">
                <div>
                  <p className="text-[15px]">Телефон отправителя (если есть)</p>
                  <PhoneInput
                    value={fromPhoneNumber}
                    onChange={(e) =>
                      setField("fromPhoneNumber", e.target.value)
                    }
                    error={false}
                  />
                </div>
                <Typography.Text
                  style={{ fontSize: "16px", display: "flex", alignItems: "center", }}  >
                  <img src="humanCourier.svg" alt="" className="pr-[8px]" />
                  Введите адрес, чтобы узнать, когда приедет курьер
                </Typography.Text>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-[8px] bg-[#ff3d81] rounded-l-md" />
          <div className="w-[55.5%] bg-white rounded-[4px] shadow-sm max-[1247px]:w-[69.5%] max-[882px]:w-[79%] max-[768px]:w-[97%] max-[390px]:w-full">
            <div className="ml-[10px] mt-[10px] flex items-center gap-[5px]">
              <div className="w-[22px] h-[22px] rounded-full border border-[#ff3d81] text-[12px] text-[#ff3d81] flex items-center justify-center">
                2
              </div>
              <span className="text-[16px]">Куда</span>
            </div>

            <div className="flex flex-col p-[20px] gap-[8px]">
              <Input
                value={toAddress}
                onChange={(e) => handleToChange(e.target.value)}
                placeholder="Солянка, 4"
                style={{ fontSize: "16px", fontWeight: "500", marginBottom: "8px", padding: "0", borderColor: !toValid || validationErrors.toAddress ? "red" : undefined, }}
                prefix={
                  <div className="flex items-center h-full">
                    <img
                      src="/mapIcon.svg"
                      alt="mapIcon"
                      className="w-[38px] rounded-l-[4px] cursor-pointer"
                      onClick={() => handleOpenMap("to")}
                    />
                  </div>
                }
              />

              <div className="flex items-center gap-[13px]">
                <div>
                  <p>Номер дома</p>
                  <Input
                    value={toHouseNumber}
                    onChange={(e) => setField("toHouseNumber", e.target.value)}
                    style={{ width: "100px", height: "36px", borderColor: validationErrors.toHouseNumber ? "red" : undefined, }} />
                </div>
                <div>
                  <p>Кв/офис</p>
                  <Input
                    value={toApartment}
                    onChange={(e) => setField("toApartment", e.target.value)}
                    style={{ width: "100px", height: "36px" }}
                  />
                </div>
              </div>

              <div className="flex justify-between w-full max-[390px]:flex-col max-[768px]:flex-col">
                <div>
                  <p className="text-[15px]">Телефон получателя</p>
                  <PhoneInput
                    value={toPhoneNumber}
                    onChange={(e) => setField("toPhoneNumber", e.target.value)}
                    error={wasSubmitted && validationErrors.toPhoneNumber}
                  />

                </div>

                <Typography.Text
                  style={{ fontSize: "16px", display: "flex", alignItems: "center", }}>
                  <img src="humanCourier.svg" className="pr-[8px]" />
                  Введите адрес, чтобы узнать, когда приедет курьер
                </Typography.Text>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Модалка карты */}
      {showMap && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
          <button
            onClick={() => setField("showMap", false)}
            className="absolute top-4 right-4 z-[60] px-3 py-3 bg-white/75 rounded hover:bg-white"
          >
            <img src="/close.svg" alt="close" className="w-[21px]" />
          </button>
          <ClientMap
            onSelect={(coords, houseNumber) =>
              handleSelectCoords(coords, activeInput!, houseNumber)
            }
          />
        </div>
      )}
    </>
  );
};
