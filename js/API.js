const forecastAPI =
  "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m";
const geoAPI =
  "https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json";
const dataPath = "../Data/plants.JSON";



export const fetchdata = async (path) => {
  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    console.log(data)
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

///----------Total KPIs

export const totalKPIs = async () => {
  const data = await fetchdata(dataPath);
  const plants = data.plants;
  console.log(plants);
  let totalRefs = 0;
  let totalPlants = 0;
  let totalValue = 0;
  plants.forEach((plant) => {
    totalPlants += plant.quantity;
    totalRefs++;
    totalValue += plant.price;
  });
  return { totalRefs, totalPlants, totalValue };
};

totalKPIs();

///---------

