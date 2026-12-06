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



///---------fetch geocoordinates from weathersearchInput 

export const getCityCoordinates = async (cityName) => {
  const query = encodeURIComponent(cityName);
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=1&language=en&format=json`;
  const data = await fetchdata(url);
  // console.log(data)
  if (!data.results || data.results.length === 0) {
    return null;
  }

  const { latitude, longitude, name, country } = data.results[0];
  // console.log(data.results[0].timezone)
  // console.log({latitude, longitude, name, country});
  
  return { latitude, longitude, name, country };
};

export const getWeatherByCoordinates = async (latitude, longitude) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weather_code`;
  const response = await fetchdata(url)
   console.log(response.latitude,response.longitude )
  return response
};


