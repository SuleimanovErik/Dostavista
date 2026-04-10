export const sendOrderToBackend = async ({
  fromCoords,
  toCoords,
  fromAddress,
  toAddress,
  fromHouseNumber,
  toHouseNumber,
  fromApartment,
  toApartment,
  fromPhoneNumber,
  toPhoneNumber,
  itemDescription,
  paymentType,
  distance,
  price,
}: {
  fromCoords: { lat: number; lng: number };
  toCoords: { lat: number; lng: number };
  fromAddress: string;
  toAddress: string;
  fromHouseNumber: string;
  toHouseNumber: string;
  fromApartment: string;
  toApartment: string;
  fromPhoneNumber: string;
  toPhoneNumber: string;
  itemDescription: string;
  paymentType: "cash" | "card";
  distance: number;
  price: number;
}) => {
  try {
    const res = await fetch("https://backend.rahmat.kg/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fromCoords,
        toCoords,
        fromAddress,
        toAddress,
        fromHouseNumber,
        toHouseNumber,
        fromApartment,
        toApartment,
        fromPhoneNumber,
        toPhoneNumber,
        itemDescription,
        paymentType,
        distance,
        price,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("❌ Ошибка при отправке:", data);
      return { success: false, message: data.message || "Ошибка запроса" };
    }

    console.log("✅ Успешно отправлено:", data);
    return { success: true, data };
  } catch (error) {
    console.error("❌ Сетевая ошибка:", error, distance);
    return { success: false, message: "Сетевая ошибка" };
  }
};