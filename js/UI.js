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
  geoIrriAdvice
} from "./DOM.js";
import {
  plantarray,
  getPlantCategories,
  getPlantExposures,
  getPlantWatering,
} from "./helper.js";

function getSafeImageSrc(image) {
  if (typeof image === "string" && image.trim() !== "") {
    return image.trim();
  }
  return "images/monstera.jpg";
}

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
      const imgSrc = getSafeImageSrc(item.image);
      return `
         <article class="plantCard flex flex-col overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white transition hover:border-[#CFC8BA] hover:shadow-md" data-id="${item.id}">
                        <img class="plant-card__img h-44 w-full bg-[#E9EEDF] object-cover" src="${imgSrc}" alt="image of ${item.name ?? "plant"}">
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

                            <span class="status status--ok inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E4F1DF] px-2.5 py-0.5 text-xs font-semibold text-[#326437]"><span class="size-1.5 rounded-full bg-current"></span>In Stock</span>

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
export const renderWeather = async ()=>{
  let res = await getCityCoordinates("tangier")
  const weather = await getWeatherByCoordinates(res.latitude,res.longitude)
  const {current , current_units} = weather ;
  console.log(current)
  console.log(current_units);
  geoLocation.textContent = res.country ? `${res.name}, ${res.country}` : res.name;
  geoWeatherTemp.innerHTML = `${current.temperature_2m}<span class="weatherUnit ml-0.5 text-xl font-medium text-[#626A67]">${current_units.temperature_2m}</span>`;
  geoWeatherHumidity.textContent = `${current.relative_humidity_2m}${current_units.relative_humidity_2m}`;
  geoWeatherRain.textContent = `${current.precipitation} ${current_units.precipitation}`;
  geoWeatherWind.textContent = `${current.wind_speed_10m} ${current_units.wind_speed_10m}`;

  
  
}