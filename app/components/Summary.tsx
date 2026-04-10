// Summary.tsx
"use client";
import React from "react";
import { useOrderStore } from "../../lib/store/orderStore";

const Summary = () => {
  const {
    itemDescription,
    selectedTag,
    paymentType,
    setField,
    calculatePrice,
    validationErrors
  } = useOrderStore();

  const tags = [
    "Документы",
    "Продукты",
    "Горячая еда",
    "Цветы",
    "Торт",
    "Подарок",
    "Другое",
  ];

  const paymentMethods = [
    {
      id: "cash",
      title: "Наличными курьеру",
      description: "Выберите адрес оплаты после отправки заказа",
      icon: "https://dostavista.ru/images/cash-icon_9ad59cc3d01ddd97b7ca93a8eb8b14ed.svg",
    },
    {
      id: "card",
      title: "Картой онлайн",
      description: "Visa, MasterСard, МИР и другие",
      icon: "https://dostavista.ru/images/card-icon_a935a2f9d7f51d8126a22c8ca5b582c0.svg",
    },
  ] as const;

  React.useEffect(() => {
    calculatePrice();
  }, []);

  return (
    <div className="flex flex-col w-[56%] gap-12 max-[1247px]:w-[69.5%] max-[882px]:w-[79%] max-[768px]:w-[97%] max-[390px]:w-full">
      <div className="w-full shadow-sm bg-white rounded-md">
        <div className="p-5 space-y-4">
          <h3 className="text-lg font-semibold">Что везём</h3>

          <input
            type="text"
            placeholder="Что везём"
            value={itemDescription}
            onChange={(e) => {
              setField('itemDescription', e.target.value);
              if (selectedTag === "Другое") {
                setField('selectedTag', null);
              }
            }}
            className="border border-[#E6E6E6] w-full p-2 rounded outline-none transition-colors duration-200 focus:border-blue-500"
            style={{
              borderColor: validationErrors.itemDescription ? "red" : "#E6E6E6"
            }}
          />
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  const newTag = tag === selectedTag ? null : tag;
                  setField('selectedTag', newTag);
                  setField('itemDescription', newTag && newTag !== "Другое" ? newTag : "");
                }}
                className={`px-3 py-1 rounded-full text-sm border transition-all ${selectedTag === tag
                    ? "bg-[#ff3d81] text-white border-[#ff3d81]"
                    : "text-[#ff3d81] border-[#ff3d81] hover:bg-[#ff3d81]/10"
                  }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-[10px]">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Способ оплаты</h3>
          <div className="flex justify-start gap-4 max-[670px]:flex-col">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setField('paymentType', method.id)}
                className={`bg-white w-[40%] flex items-center gap-4 p-4 rounded-md border text-left transition-all duration-400 max-[630px]:w-full ${paymentType === method.id
                    ? "border-[#ff3d81]"
                    : "border-gray-200 hover:border-[#ff3d81]"
                  }`}
              >
                <img src={method.icon} className="w-[36px] mt-1" />
                <div>
                  <p className="font-[500] text-black text-[16px]">
                    {method.title}
                  </p>
                  <p className="text-[12px] text-gray-600">
                    {method.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
        <a href="https://rahmat.kg/promo/" className="text-[17px] text-[#ff3d81] font-[500] w-[180px]">
          Где взять промокод ?
        </a>
      </div>
    </div>
  );
};

export default Summary;