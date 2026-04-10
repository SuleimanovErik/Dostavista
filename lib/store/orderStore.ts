import { create } from 'zustand';
import { getRouteDistance } from '../utils/routing';
import { getAddressFromCoords } from '../utils/geocoding';
import { sendOrderToBackend } from '@/app/api/sendOrder';

interface OrderState {
  validationErrors: {
    fromAddress: boolean;
    toAddress: boolean;
    fromHouseNumber: boolean;
    toHouseNumber: boolean;
    toPhoneNumber: boolean;
    itemDescription: boolean;
  };

  wasSubmitted: boolean;

  fromCoords: [number, number] | null;
  toCoords: [number, number] | null;
  fromAddress: string;
  toAddress: string;
  fromHouseNumber: string;
  toHouseNumber: string;
  fromApartment: string;
  toApartment: string;
  fromPhoneNumber: string;
  toPhoneNumber: string;
  fromValid: boolean;
  toValid: boolean;

  itemDescription: string;
  selectedTag: string | null;
  paymentType: 'cash' | 'card';

  showMap: boolean;
  activeInput: 'from' | 'to' | null;

  distance: number | null;
  price: number | null;
  isLoading: boolean;
  error: string | null;

  setField: <K extends keyof Omit<OrderState,
    'setField' | 'calculatePrice' | 'submitOrder' | 'resetOrder' |
    'handleSelectCoords' | 'handleOpenMap' | 'handleCloseMap' | 'validateAddress'
  >>(field: K, value: OrderState[K]) => void;

  calculatePrice: () => Promise<void>;
  submitOrder: () => Promise<{ success: boolean; message?: string }>;
  resetOrder: () => void;

  handleOpenMap: (type: 'from' | 'to') => void;
  handleCloseMap: () => void;
  handleSelectCoords: (coords: [number, number], type: 'from' | 'to', houseNumber?: string) => Promise<void>;
  validateAddress: (address: string, type: 'from' | 'to') => boolean;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  validationErrors: {
    fromAddress: false,
    toAddress: false,
    fromHouseNumber: false,
    toHouseNumber: false,
    toPhoneNumber: false,
    itemDescription: false,
  },
  wasSubmitted: false,
  fromCoords: null,
  toCoords: null,
  fromAddress: '',
  toAddress: '',
  fromHouseNumber: '',
  toHouseNumber: '',
  fromApartment: '',
  toApartment: '',
  fromPhoneNumber: '',
  toPhoneNumber: '',
  fromValid: true,
  toValid: true,
  itemDescription: '',
  selectedTag: null,
  paymentType: 'cash',
  showMap: false,
  activeInput: null,
  distance: null,
  price: 70,
  isLoading: false,
  error: null,

  setField: (field, value) => set({ [field]: value }),

  handleOpenMap: (type) => {
    set({ activeInput: type, showMap: true });
  },

  handleCloseMap: () => {
    set({ showMap: false, activeInput: null });
  },

  handleSelectCoords: async (coords, type, houseNumber = '') => {
    let address = await getAddressFromCoords(coords[0], coords[1]);
    const parts = address.split(',').map(part => part.trim());
    if (parts.length > 3) {
      address = `${parts[0]}, ${parts[1]}, ${parts[2]}, ${parts[3]}`;
    }

    const isValid = get().validateAddress(address, type);

    if (type === 'from') {
      set({
        fromAddress: address,
        fromHouseNumber: houseNumber,
        fromCoords: coords,
        fromValid: isValid
      });
    } else {
      set({
        toAddress: address,
        toHouseNumber: houseNumber,
        toCoords: coords,
        toValid: isValid
      });
    }

    set({ showMap: false, activeInput: null });

    if (get().fromCoords && get().toCoords) {
      await get().calculatePrice();
    }
  },

  validateAddress: (address, type) => {
    const isValid = address.toLowerCase().includes("kara-balta") ||
      address.toLowerCase().includes("кара-балта");

    if (type === 'from') {
      set({ fromValid: isValid });
    } else {
      set({ toValid: isValid });
    }

    return isValid;
  },

  calculatePrice: async () => {
    const { fromCoords, toCoords } = get();

    if (!fromCoords || !toCoords) {
      set({ price: 70, isLoading: false });
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const meters = await getRouteDistance(fromCoords, toCoords);
      const km = meters / 1000;
      const price = Math.round(70 + km * 7);

      set({ distance: meters, price, isLoading: false });
    } catch (err) {
      console.error(err)
      set({
        error: 'Ошибка при расчете маршрута',
        isLoading: false,
        distance: null,
        price: null
      });
    }
  },

  submitOrder: async () => {
    const {
      fromAddress, toAddress,
      fromHouseNumber, toHouseNumber,
      fromPhoneNumber,
      toPhoneNumber, itemDescription,
      fromValid, toValid,
      fromCoords, toCoords,
      paymentType, price,
      fromApartment, toApartment,
      distance
    } = get();

    const errors: OrderState['validationErrors'] = {
      fromAddress: !fromAddress,
      toAddress: !toAddress,
      fromHouseNumber: !fromHouseNumber,
      toHouseNumber: !toHouseNumber,
      toPhoneNumber: !toPhoneNumber,
      itemDescription: !itemDescription
    };

    set({
      validationErrors: errors,
      wasSubmitted: true
    });

    const hasError = Object.values(errors).some((v) => v);

    if (hasError) {
      return { success: false, message: "Пожалуйста, заполните все обязательные поля" };
    }

    if (!fromValid || !toValid) {
      return { success: false, message: 'Адреса должны быть в пределах Кара-Балты' };
    }

    if (!price || !fromCoords || !toCoords || !distance) {
      return { success: false, message: 'Не удалось рассчитать стоимость доставки' };
    }

    try {
      const response = await sendOrderToBackend({
        fromCoords: { lat: fromCoords[0], lng: fromCoords[1] },
        toCoords: { lat: toCoords[0], lng: toCoords[1] },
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
        price,
        distance,
      });

      if (!response.success) {
        return {
          success: false,
          message: response.message || "Ошибка от сервера",
        };
      }

      get().resetOrder();
      return { success: true };
    } catch (error) {
      console.error(error)
      return {
        success: false,
        message: "Ошибка при отправке заказа на сервер",
      };
    }
  },

  resetOrder: () => set({
    fromCoords: null,
    toCoords: null,
    fromAddress: '',
    toAddress: '',
    fromHouseNumber: '',
    toHouseNumber: '',
    fromApartment: '',
    toApartment: '',
    fromPhoneNumber: '',
    toPhoneNumber: '',
    fromValid: true,
    toValid: true,
    itemDescription: '',
    selectedTag: null,
    paymentType: 'cash',
    showMap: false,
    activeInput: null,
    distance: null,
    price: null,
    isLoading: false,
    error: null,
    wasSubmitted: false,
    validationErrors: {
      fromAddress: false,
      toAddress: false,
      fromHouseNumber: false,
      toHouseNumber: false,
      toPhoneNumber: false,
      itemDescription: false,
    },
  })
}));