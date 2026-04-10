"use client";
import { SubmitButton } from "@/app/components/SubmitButton";
import React from "react";
import { useOrderStore } from "../../lib/store/orderStore";

export const TotalModal = () => {
  const { price, submitOrder, isLoading } = useOrderStore();

  const handleSubmit = async () => {
    const result = await submitOrder();
    if (!result.success) {
      alert(result.message);
      return;
    }

    console.log('Goood!!!!');

  };



  return (
    <section className="w-[56%] shadow-sm bg-white rounded-md max-[1247px]:w-[69.5%] max-[882px]:w-[79%] max-[768px]:w-[97%] max-[390px]:w-full">
      <div className="px-5 pt-7 pb-5">
        <p className="text-[26px] font-medium pb-7">
          Итого: {isLoading ? "расчёт..." : price ? `${price} сом` : price}
        </p>

        <SubmitButton
          onClick={handleSubmit}
          disabled={!price}
          isLoading={isLoading}
        />

        <div className="pt-4 text-[15px] text-[#969493] space-y-4">
          <p>
            Параметры смс-уведомлений для вас и получателей можно настроить
            после подтверждения заказа.
          </p>
          <p>
            Нажимая кнопку «Отправить заказ», вы соглашаетесь с{" "}
            <a
              className="text-[#d83174] underline"
              href="https://robot.dostavista.ru/data-files/public-static-files/91191ec678463f5a143e5a743f06326102b45903c0a8cbf7b66739d88f761f76.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Правилами использования ПО Dostavista
            </a>{" "}
            и{" "}
            <a
              className="text-[#d83174] underline"
              href="https://dostavista.ru/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Политикой по обработке персональных данных
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};


