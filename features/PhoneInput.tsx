"use client";

import React from "react";
import MaskedInput from "antd-mask-input";

interface PhoneInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error:boolean;
}

export const PhoneInput = ({ value, onChange, error }: PhoneInputProps) => {
  return (
    <MaskedInput
      mask="+996 000 000 000"
      placeholder="+996 _ _ ___"
      autoComplete="off"
      inputMode="tel"
      value={value}
      onChange={onChange}
      style={{
        width: "160px",
        height: "36px",
        fontSize: "16px",
        borderRadius: "4px",
        marginTop: "8px",
        marginBottom: "8px",
        borderColor: error ? "red" : undefined, 
      }}
      className="w-full max-w-[691px] placeholder:text-[#2d2928] placeholder:opacity-100"
    />
  );
};
