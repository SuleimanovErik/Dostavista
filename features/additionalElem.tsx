'use client';
import { Input, Select } from "antd";

const { Option } = Select; import React from "react";

export const AdditionalElem = () => {
  const [isExpanded, setIsExpanded] = React.useState<boolean>(false);

  return (
    <main>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="flex justify-between gap-5 mt-[8px]">
          <Input placeholder="Контакное лицо" style={{
            fontWeight: "500",
            fontSize: "16px",
          }} />
          <Input placeholder="Внутр. номер заказа" style={{
            fontWeight: "500",
            fontSize: "16px",
          }} />
          <Select
            defaultValue="option1"
            style={{
              position: "relative",
              width: "100%",
              height: "38px",
              borderRadius: "3px",
              fontSize: "16px",
              cursor: "pointer",
            }}>
            <Option value="option1">Денежных операции нет</Option>
            <Option value="option2">Выкупить товар</Option>
          </Select>
        </div>
      </div>
      <button
        onClick={() => setIsExpanded((prev) => !prev)}
        className="pt-[8px] text-[15px] flex justify-start text-[#ff3d81] font-normal cursor-pointer"
      >
        {isExpanded ? "Скрыть дополнительные поля ↑" : "Дополнительно ↓"}
      </button>
    </main>
  );
};
