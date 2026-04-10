"use client";
import React, { useState } from "react";

const deliveryOptions = [
  {
    img: "/time.svg",
    title: "Как можно скорее",
    description: "Заказ заберет и доставит ближайший свободный курьер",
    price: 70,
    details: [
      "Доставим пешком, на велосипеде или на самокате",
      "Возьмем груз до 5 кг",
      "Работам по городу Кара-Балта",
    ],
  },
 
];

export const CalculationPrice = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <main
      className="w-[56%] shadow-sm bg-white p-[20px] max-[1247px]:w-[70%] rounded-[4px] max-[882px]:w-[80%] max-[768px]:w-[98%]
    max-[390px]:w-full"
    >
      <div className="flex justify-center gap-2">
        {deliveryOptions.map((option, index) => (
          <div
            key={index}
            className="w-full border border-[#d5d4d4] rounded-[8px] p-[12px] hover:border-[#ff3d81] transition-all duration-300"
          >
            <img src={option.img} alt={option.title} />
            <div>
              <h4 className="text-[#2d2928] font-bold mt-[6px] mb-[8px] max-[882px]:text-[12px]">
                {option.title}
              </h4>
            </div>

            <div>
              <p className="text-[#969493] text-[13px] font-medium pb-[8px] max-[882px]:text-[12px]">
                {option.description}
              </p>
            </div>

            <div>
              <h5 className="text-[20px] text-[#2d2928] font-normal mb-2 max-[390px]:text-[16px]">
                от {option.price} сом
              </h5>
            </div>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                }`}
            >
              <hr className="border-none h-[1px] bg-[#e8e8e8] mb-[10px]" />
              <ol className="text-[13px] text-[#5e5c5c] font-[400] mb-2 list-decimal ml-[14px]">
                {option.details.map((detail, i) => (
                  <li className="mb-[8px] mt-[5px]" key={i}>
                    {detail}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>

      <div className="flex mt-4">
        <button
          onClick={() => setIsExpanded((prev) => !prev)}
          className="text-[#ff3d81] text-[18px] font-normal cursor-pointer max-[390px]:text-[16px]"
        >
          {isExpanded ? "Скрыть" : "Подробнее"}
        </button>
      </div>
    </main>
  );
};
