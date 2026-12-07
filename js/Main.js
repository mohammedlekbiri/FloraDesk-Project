import {
  fetchdata,
  plantsPath,
  getCityCoordinates,
  getWeatherByCoordinates,
} from "./API.js";
import {
  dashPlantsContainer,
  heroAddPlantBtn,
  plantForm,
  PlantDialog,
  cancelDialogBtn,
  dashPlantSearchInput,
  dashCategorieFilter,
  dashExposureFilter,
  dashWateringFilter,
  dashStockFilter,
  dashSortFilter,
  dashFilters,
  closeDialog,
  totalMoney,
  totalPlantRefs,
  totalStockUnits,
  citySearchInput,
  weatherImage,
  geoLocation,
  geoWeatherTemp,
  geoWeatherTempUnit,
  geoWeatherCondition,
  geoWeatherHumidity,
  geoWeatherWind,
  geoWeatherRain,
  geoIrriAdvice,
  geoWeatherHumidityUnit,
  geoWeatherRainVolume,
  geoWeatherWindSpeed,
  formActionText,
  formInputs
} from "./DOM.js";
import {
  renderPlant,
  renderCategories,
  renderExposures,
  renderWatering,
  renderWeather,
  renderCriticItems
} from "./UI.js";
import { createPlant, deletePlant, modifyPlant } from "./CRUD.js";
import { plantarray, createSwal, deleteSwal, sortPlants } from "./helper.js";
import { getData } from "./LocalStorage.js";

//----------event listeners

//-------initial plants load
document.addEventListener("DOMContentLoaded", () => {
  renderPlant();
  renderCategories();
  renderExposures();
  renderWatering();
  totalKPIs();
  renderCriticItems();
});

//---------KPI Logic and displaying
export const totalKPIs = async () => {
  const plants = await plantarray();
  console.log(plants);

  const totalPlantType = plants.length;
  const totalPlants = plants.reduce((sum, plant) => sum + plant.quantity, 0);
  const totalValue = plants.reduce(
    (sum, plant) => sum + plant.quantity * plant.price,
    0,
  );
  const criticStockItems = plants.filter((plant) => {
    return plant.quantity <= 5;
  });
  console.log(criticStockItems);

  totalMoney.textContent = totalValue;
  totalPlantRefs.textContent = totalPlantType;
  totalStockUnits.textContent = totalPlants;
  return { totalPlantType, totalPlants, totalValue, criticStockItems };
};

//-------modify or delete plant event listeners
dashPlantsContainer.addEventListener("click", async (e) => {
  const res = plantAction(e);
  if (!res) return;

  if (res.action == "edit") {
    plantForm.reset();
    PlantDialog.showModal();
    modifyPlant(res.targetID);
    totalKPIs();
  } else {
    const confirmation = await deleteSwal();
    if (confirmation) {
      deletePlant(res.target);
      renderPlant();
      totalKPIs();
    }
  }
});

//------dialog opening and closing
heroAddPlantBtn.addEventListener("click", () => {
  plantForm.reset();
  PlantDialog.showModal();
  formActionText.textContent = "Add a new plant";
});

closeDialog.addEventListener("click", () => {
  PlantDialog.close();
});
cancelDialogBtn.addEventListener("click", () => {
  PlantDialog.close();
});

//---dialog form submit
plantForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  console.log("submit fired");

  await createPlant();
  await totalKPIs();
  PlantDialog.close();
  createSwal();
  await renderPlant();
  console.log("plant created");
   updatePlantsView();
});

///----------- return the selected plant
const plantAction = (e) => {
  try {
    const card = e.target.closest("[data-id]");
    const actionBtn = e.target.closest("[data-action]");
    const selectedPlant = e.target.closest(".plantCard");

    if (!actionBtn || !card) return;
    return {
      action: actionBtn.dataset.action,
      targetID: actionBtn.dataset.id,
      target: selectedPlant,
    };
  } catch (err) {
    console.error(err.message);
  }
};

///----------- handle the filtering function
export function getFilteredPlants(
  plants,
  {
    searchText = "",
    category = "",
    exposure = "",
    watering = "",
    stock = "",
    sort = "",
  },
) {
  const query = searchText.trim().toLowerCase();

  let result = plants.filter((plant) => {
    // 1. Search filter (matches name OR scientificName if search box is non-empty)
    if (query) {
      const name = (plant.name ?? "").toLowerCase();
      const sci = (plant.scientificName ?? "").toLowerCase();
      if (!name.includes(query) && !sci.includes(query)) return false;
    }

    // 2. Category filter
    if (category && category !== "all") {
      if ((plant.category ?? "").toLowerCase() !== category.toLowerCase())
        return false;
    }

    // 3. Exposure filter
    if (exposure && exposure !== "all") {
      if ((plant.exposition ?? "").toLowerCase() !== exposure.toLowerCase())
        return false;
    }

    // 4. Watering filter
    if (watering && watering !== "all") {
      if ((plant.watering ?? "").toLowerCase() !== watering.toLowerCase())
        return false;
    }

    // 5. Stock filter
    if (stock && stock !== "all") {
      const qty = Number(plant.quantity) || 0;
      if (stock === "instock" && qty <= 10) return false;
      if (stock === "lowstock" && (qty <= 0 || qty > 10)) return false;
      if (stock === "nostock" && qty > 0) return false;
    }

    return true;
  });

  // 6. Sort last on a shallow copy so original array stays untouched
  result = sortPlants([...result], sort);

  return result;
}

//---------filters  selection event listenner

dashFilters.addEventListener("change", () => {
  updatePlantsView();
});
dashFilters.addEventListener("input", () => {
  updatePlantsView();
});

export async function updatePlantsView() {
  const plants = await plantarray();

  const filtered = getFilteredPlants(plants, {
    searchText: dashPlantSearchInput?.value ?? "",
    category: dashCategorieFilter?.value ?? "",
    exposure: dashExposureFilter?.value ?? "",
    watering: dashWateringFilter?.value ?? "",
    stock: dashStockFilter?.value ?? "",
    sort: dashSortFilter?.value ?? "",
  });

  renderPlant(filtered);
}

///------------ weather input event listenner

citySearchInput.addEventListener("change", async (e) => {
  const searchtext = e.target.value;
  // console.log(searchtext);
  const coordinates = await getCityCoordinates(searchtext);
  // console.log(coordinates.name);
  // console.log(coordinates.country);

  const latitude = coordinates.latitude;
  const longitude = coordinates.longitude;

  let weatherResult = await getWeatherByCoordinates(latitude, longitude);
  let weatherData = weatherResult.current;
  let wheatherUnits = weatherResult.current_units;
  console.log(weatherData)
  console.log(wheatherUnits);

  await renderWeather(
    coordinates.name,
    coordinates.country,
    weatherData,
    wheatherUnits,
  );
});


//-------- form inputs event listenner for regex 

formInputs.forEach(input => {
  

});
// console.log(formInputs)