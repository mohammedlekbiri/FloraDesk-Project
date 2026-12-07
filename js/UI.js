import {
  dashPlantsContainer,
  dashCategorieFilter,
  dashExposureFilter,
  dashWateringFilter,
  geoWeatherTemp,
  geoWeatherCondition,
  geoWeatherHumidity,
  geoWeatherWind,
  geoWeatherRain,
  geoIrriAdvice,
  stockAlertContainer
} from "./DOM.js";
import { getCityCoordinates, getWeatherByCoordinates } from "./API.js";
import {
  plantarray,
  getPlantCategories,
  getPlantExposures,
  getPlantWatering,
} from "./helper.js";
import { totalKPIs } from "./Main.js";

//------------ render Plant Items in the Dashboard

export const renderPlant = async (plantsList = null) => {
  const plants = Array.isArray(plantsList) ? plantsList : await plantarray();
  dashPlantsContainer.innerHTML = "";

  if (plants.length === 0) {
    dashPlantsContainer.innerHTML = `
      <p class="col-span-full py-8 text-center text-sm text-[#626A67]">
        No plants match the selected filters.
      </p>
    `;
    return;
  }

  const html = plants
    .map((item) => {
      return `
         <article class="plantCard flex flex-col overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white transition hover:border-[#CFC8BA] hover:shadow-md" data-id="${item.id}">
                        <img class="plant-card__img h-44 w-full bg-[#E9EEDF] object-cover" src="${item.image ?? "../Assets/plant_placeholder/plant_img.jpg"}" alt="image of ${item.name ?? "plant"}">
                        <div class="plant-card__body relative flex flex-1 flex-col gap-2 p-4 pb-5">
                            <h3 class="plant-card__name text-lg font-semibold">${item.name ?? ""}</h3>
                            <p class="plant-card__latin -mt-1 text-sm text-[#626A67] italic">${item.scientificName ?? ""}</p>
                            <span class="tag w-fit rounded-full bg-[#E9EEDF] px-2.5 py-0.5 text-xs font-medium text-[#326437]">${item.category ?? ""}</span>
                            <dl class="plant-card__info my-2 grid grid-cols-2 gap-3 border-y border-[#E8E2D8] py-3">
                                <div class="info-row flex items-start gap-2.5">
                                    <i class="fa-solid fa-boxes-stacked mt-1 text-sm text-[#326437]"></i>
                                    <div>
                                        <dt class="info-row__label text-xs text-[#626A67]">Qty in Stock</dt>
                                        <dd class="info-row__value mt-0.5 text-sm font-semibold">${item.quantity ?? 0}</dd>
                                    </div>
                                </div>
                                <div class="info-row flex items-start gap-2.5">
                                    <i class="fa-solid fa-tag mt-1 text-sm text-[#326437]"></i>
                                    <div>
                                        <dt class="info-row__label text-xs text-[#626A67]">Price / Unit</dt>
                                        <dd class="info-row__value mt-0.5 text-sm font-semibold">${item.price ?? 0} DH</dd>
                                    </div>
                                </div>
                            </dl>
                               ${
                                 item.quantity > 10
                                   ? `<span class="status status--ok inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E4F1DF] px-2.5 py-0.5 text-xs font-semibold text-[#326437]"><span class="size-1.5 rounded-full bg-current"></span>In Stock</span>`
                                   : item.quantity >= 1
                                     ? `<span class="status status--low inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold text-[#92400E]"><span class="size-1.5 rounded-full bg-current"></span>Low Stock</span>`
                                     : `<span class="status status--out inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FDE8E8] px-2.5 py-0.5 text-xs font-semibold text-[#9B1C1C]"><span class="size-1.5 rounded-full bg-current"></span>Out of Stock</span>`
                               }


                            <div class="plantCardActions absolute right-4 bottom-4 flex gap-1.5">
                                <button class="plantEditBtn btn-icon grid size-8 cursor-pointer place-items-center rounded-lg border border-[#E8E2D8] bg-white text-sm text-[#626A67] transition hover:border-[#326437] hover:text-[#123B2C]" type="button" aria-label="Edit" data-action="edit" data-id="${item.id}"><i class="fa-solid fa-pen-to-square"></i></button>
                                <button class="plantDltBtn btn-icon grid size-8 cursor-pointer place-items-center rounded-lg border border-[#E8E2D8] bg-white text-sm text-[#626A67] transition hover:border-[#B42318] hover:bg-[#FDECEA] hover:text-[#B42318]" type="button" aria-label="Delete" data-action="delete" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>
                    </article>
        `;
    })
    .join("");

  dashPlantsContainer.innerHTML = html;
};

// ------ render filter options ---------//
//---- render categories
export const renderCategories = async () => {
  try {
    const categories = await getPlantCategories();
    categories?.forEach((category) => {
      dashCategorieFilter.innerHTML += `<option value="${category}">${category}</option>`;
    });
  } catch (error) {
    console.error(error);
  }
};

//---- render exposures
export const renderExposures = async () => {
  try {
    const exposures = await getPlantExposures();
    exposures?.forEach((exposure) => {
      dashExposureFilter.innerHTML += `<option value="${exposure}">${exposure}</option>`;
    });
  } catch (error) {
    console.error(error);
  }
};

//----- render watering
export const renderWatering = async () => {
  try {
    const waterings = await getPlantWatering();
    waterings?.forEach((watering) => {
      dashWateringFilter.innerHTML += `<option value="${watering}">${watering}</option>`;
    });
  } catch (error) {
    console.error(error);
  }
};

///------- render weather data
export const renderWeather = async (
  city,
  country,
  weatherData,
  weatherUnits,
) => {
  console.log(city, country);

  console.log(weatherData, weatherUnits);

  geoLocation.textContent = city ? `${city}, ${country}` : city;
  geoWeatherTemp.innerHTML = `${weatherData.temperature_2m}<span class="weatherUnit ml-0.5 text-xl font-medium text-[#626A67]">${weatherUnits.temperature_2m}</span>`;
  geoWeatherHumidity.textContent = `${weatherData.relative_humidity_2m}${weatherUnits.relative_humidity_2m}`;
  geoWeatherRain.textContent = `${weatherData.precipitation} ${weatherUnits.precipitation}`;
  geoWeatherWind.textContent = `${weatherData.wind_speed_10m} ${weatherUnits.wind_speed_10m}`;
};

//-------- render regex errors

export const renderRegexError = (input, message) => {
  const errorElement = document.querySelector(`#${input.id}`);

};

//-------- render critic stock items 

export const renderCriticItems = async (items)=>{
    const Kpis = await totalKPIs();
    const criticItems = Kpis.criticStockItems ; 
    console.log(criticItems);
    
    if(items == []){
        stockAlertContainer.innerHTML = ` <div class="flex flex-col items-center justify-center text-center py-14 px-4">

        <!-- Success Icon -->
        <div class="flex items-center justify-center w-16 h-16 rounded-full bg-green-50 mb-4">
            <i class="fa-solid fa-seedling text-3xl text-green-600"></i>
        </div>

        <!-- Message -->
        <h4 class="text-lg font-semibold text-gray-800 mb-2">
            All stocks are healthy!
        </h4>

        <p class="text-sm text-gray-500 max-w-sm leading-relaxed">
            Great job! There are currently no plants with critical stock levels.
            Your inventory is looking good.
        </p>

        <!-- Status -->
        <div class="flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-green-50 border border-green-100">
            <span class="w-2 h-2 rounded-full bg-green-500"></span>
            <span class="text-xs font-medium text-green-700">
                No critical items
            </span>
        </div>

    </div>`
    }

    const html =  criticItems.map((item) => {
       return  `
         <li class="alert-item flex items-center gap-3.5 rounded-xl border border-[#E8E2D8] bg-white px-3 py-2.5">

            <img 
                class="alert-item__img size-11 shrink-0 rounded-lg bg-[#E9EEDF] object-cover"
                src="${item.image ?? "../Assets/plant_placeholder/plant_img.jpg"}"
                alt="${item.name}"
            >

            <div class="alert-item__info min-w-0 flex-1">
                <h3 class="alert-item__name text-sm font-semibold">
                    ${item.name}
                </h3>

                <p class="alert-item__latin text-xs text-[#626A67] italic">
                    ${item.scientificName}
                </p>
            </div>

            <p class="alert-item__qty text-sm whitespace-nowrap text-[#626A67]">
                Qty:
                <strong class="alert-item__qty-value font-semibold text-[#123B2C]">
                    ${item.quantity} units
                </strong>
            </p>

            <span class="badge badge--critical inline-flex items-center gap-1.5 rounded-full bg-[#FDECEA] px-2.5 py-0.5 text-xs font-semibold text-[#B42318]">
                <span class="size-1.5 rounded-full bg-current"></span>
                Critical
            </span>

        </li>
    `;
}).join("");

stockAlertContainer.innerHTML = html

}


