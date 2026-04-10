import { create } from 'zustand';

export const BASE_CITY = "Кара-Балта, ";
const KARABALTA_CENTER: [number, number] = [42.8141, 73.8481];
const SERVICE_RADIUS = 0.45; // ~50 км в градусах

interface AddressData {
  address: string;
  houseNumber: string;
}

interface MapState {
  coords: [number, number];
  addressData: AddressData;
  manualInput: string;
  flyToCoords: [number, number] | null;
  inputError: boolean;
  isLocationValid: boolean;
  setCoords: (coords: [number, number]) => void;
  setAddressData: (data: AddressData) => void;
  setManualInput: (input: string) => void;
  setFlyToCoords: (coords: [number, number] | null) => void;
  setInputError: (error: boolean) => void;
  setIsLocationValid: (valid: boolean) => void;
  validateLocation: (lat: number, lng: number) => boolean;
  fetchAddress: (lat: number, lng: number) => Promise<void>;
  searchAddress: (query: string) => Promise<void>;
}

export const useMapStore = create<MapState>((set, get) => ({
  coords: KARABALTA_CENTER,
  addressData: {
    address: "Загрузка адреса...",
    houseNumber: ""
  },
  manualInput: BASE_CITY,
  flyToCoords: null,
  inputError: false,
  isLocationValid: true,

  setCoords: (coords) => set({ coords }),
  setAddressData: (addressData) => set({ addressData }),
  setManualInput: (manualInput) => set({ manualInput }),
  setFlyToCoords: (flyToCoords) => set({ flyToCoords }),
  setInputError: (inputError) => set({ inputError }),
  setIsLocationValid: (isLocationValid) => set({ isLocationValid }),

  validateLocation: (lat, lng) => {
    const inRadius = 
      Math.abs(lat - KARABALTA_CENTER[0]) < SERVICE_RADIUS && 
      Math.abs(lng - KARABALTA_CENTER[1]) < SERVICE_RADIUS;
    
    set({ isLocationValid: inRadius });
    return inRadius;
  },

  fetchAddress: async (lat, lng) => {
    try {
      const isValid = get().validateLocation(lat, lng);
      if (!isValid) {
        set({
          addressData: {
            address: "Адрес вне зоны обслуживания",
            houseNumber: ""
          },
          isLocationValid: false
        });
        return;
      }

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        {
          headers: {
            "User-Agent": "dostavista-clone"
          }
        }
      );
      const data = await res.json();
      const address = data.address || {};
      const road = address.road || "";
      const houseNumber = address.house_number || "";
      const city = address.city || address.town || address.village || "";

      const streetPart = [road].filter(Boolean).join(" ");
      const cleanAddress = [streetPart, city].filter(Boolean).join(", ");

      set({
        addressData: {
          address: cleanAddress || data.display_name || "Адрес не найден",
          houseNumber
        },
        isLocationValid: true
      });
    } catch {
      set({
        addressData: {
          address: "Ошибка при получении адреса",
          houseNumber: ""
        },
        isLocationValid: false
      });
    }
  },

  searchAddress: async (query) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`,
        {
          headers: {
            "User-Agent": "dostavista-clone"
          }
        }
      );
      const data = await res.json();
      if (data.length) {
        const { lat, lon } = data[0];
        const newCoords: [number, number] = [parseFloat(lat), parseFloat(lon)];
        const isValid = get().validateLocation(newCoords[0], newCoords[1]);
        
        set({
          flyToCoords: newCoords,
          coords: newCoords,
          inputError: !isValid,
          isLocationValid: isValid
        });
      } else {
        set({ 
          inputError: true,
          isLocationValid: false
        });
      }
    } catch {
      set({ 
        inputError: true,
        isLocationValid: false
      });
    }
  }
}));