"use client";

import React from "react";


interface SubmitButtonProps {
  onClick: () => void | Promise<void>;
  disabled?: boolean;
  isLoading?: boolean;
  label?: string;
}

export const SubmitButton = ({
  onClick,
  disabled = false,
  isLoading = false,
  label = "Отправить заказ",
}: SubmitButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full bg-[#d83174] text-white rounded-md py-3 px-6 text-[17px] font-medium flex justify-center items-center transition-opacity ${
        disabled || isLoading ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
      }`}
    >
      {isLoading ? (
        <p>Loading.....</p>
      ) : null}
      {isLoading ? "Отправка..." : label}
    </button>
  );
};