export const getRouteDistance = async (
  fromCoords: [number, number],
  toCoords: [number, number]
): Promise<number> => {
  const apiKey = '5b3ce3597851110001cf62487eb6ad00655b43c4a5d6148a3f74db43'; // вставь сюда свой ключ

  const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${apiKey}`;

  const body = {
    coordinates: [
      [fromCoords[1], fromCoords[0]], // [долгота, широта]
      [toCoords[1], toCoords[0]],
    ],
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Ошибка API: ${response.statusText}`);
  }

  const data = await response.json();

  if (
    !data.routes ||
    !Array.isArray(data.routes) ||
    data.routes.length === 0 ||
    !data.routes[0].summary ||
    typeof data.routes[0].summary.distance !== 'number'
  ) {
    throw new Error('Некорректный ответ от API');
  }

  const meters = data.routes[0].summary.distance; // расстояние в метрах
  console.log(meters)
  return meters;
};
