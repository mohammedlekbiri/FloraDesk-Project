export const forecastAPI =
  "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m";
export const geoAPI =
  "https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json";
export const plantsPath = "../Data/plants.JSON";


///---------fetch plants from plants.JSON
export const fetchdata = async (path) => {
  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

///----------Total KPIs



///---------fetch geolocation from  


