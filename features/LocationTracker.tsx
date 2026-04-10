"use client";

import { useMapEvents } from "react-leaflet";
import { useMapStore } from "../lib/store/mapStore";

const LocationTracker = () => {
  const { setCoords, fetchAddress, validateLocation } = useMapStore();

  useMapEvents({
    moveend: (e) => {
      const map = e.target;
      const center = map.getCenter();
      const newCoords: [number, number] = [center.lat, center.lng];
      setCoords(newCoords);
      validateLocation(newCoords[0], newCoords[1]);
      fetchAddress(newCoords[0], newCoords[1]);
    }
  });

  return null;
};

export default LocationTracker;