import { useMap } from "react-leaflet";
import { useEffect } from "react";


const FlyToLocation = ({ coords }: { coords: [number, number] }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo(coords, 17);
  }, [coords, map]);

  return null;
};

export default FlyToLocation;