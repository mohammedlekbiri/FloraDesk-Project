import {  fetchdata, plantsPath } from "./API.js";
import { dashPlantsContainer,dashCategorieFilter,dashExposureFilter,dashPlantSearchInput,dashWateringFilter,dashSortFilter,dashStockFilter } from "./DOM.js";
import { plantarray,getPlantCategories,getPlantExposures,getPlantWatering } from "./helper.js";
import { getData } from "./LocalStorage.js";





//------------ render Plant Items in the Dashboard

export const renderPlant = async ()=>{
  
        let plants = await plantarray();
        // if(!plants){ plants = await plantarray() }
    dashPlantsContainer.innerHTML=`` ;
    let html = plants.map(item => {
        // let stockbadge= item.stock == 0 ? '<span class="status status--ok inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E4F1DF] px-2.5 py-0.5 text-xs font-semibold text-[#326437]"><span class="size-1.5 rounded-full bg-current"></span>In Stock</span>'
        //                 : item.stock <= 5 ? 

        return `
         <article class="plantCard flex flex-col overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white transition hover:border-[#CFC8BA] hover:shadow-md" data-id="${item.id}">
                        <img class="plant-card__img h-44 w-full bg-[#E9EEDF] object-cover" src=${item.image} alt="image of ${item.name}">
                        <div class="plant-card__body relative flex flex-1 flex-col gap-2 p-4 pb-5">
                            <h3 class="plant-card__name text-lg font-semibold">${item.name}</h3>
                            <p class="plant-card__latin -mt-1 text-sm text-[#626A67] italic">${item.scientificName}</p>
                            <span class="tag w-fit rounded-full bg-[#E9EEDF] px-2.5 py-0.5 text-xs font-medium text-[#326437]">${item.category}</span>
                            <dl class="plant-card__info my-2 grid grid-cols-2 gap-3 border-y border-[#E8E2D8] py-3">
                                <div class="info-row flex items-start gap-2.5">
                                    <i class="fa-solid fa-boxes-stacked mt-1 text-sm text-[#326437]"></i>
                                    <div>
                                        <dt class="info-row__label text-xs text-[#626A67]">Qty in Stock</dt>
                                        <dd class="info-row__value mt-0.5 text-sm font-semibold">${item.quantity}</dd>
                                    </div>
                                </div>
                                <div class="info-row flex items-start gap-2.5">
                                    <i class="fa-solid fa-tag mt-1 text-sm text-[#326437]"></i>
                                    <div>
                                        <dt class="info-row__label text-xs text-[#626A67]">Price / Unit</dt>
                                        <dd class="info-row__value mt-0.5 text-sm font-semibold">${item.price}</dd>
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
        `
    }).join("")
    dashPlantsContainer.innerHTML = html
    
}
// renderPlant()




// ------ render filter options ---------//
//---- render categories
export const renderCategories = async ()=>{
    try {
        let categories = await getPlantCategories()
        categories.forEach(category => {
            dashCategorieFilter.innerHTML += `<option >${category}</option>`
            console.log(category)
        });
       
    } catch (error) {
        console.error(error.name)
        console.error(error.status)
    }
}
//---- render exposures 
export const renderExposures = async ()=>{
    try {
        let exposures = await getPlantExposures()
        exposures.forEach(exposure => {
            dashExposureFilter.innerHTML += `<option >${exposure}</option>`
            console.log(exposure)
        });
       
    } catch (error) {
       console.error(error.name)
        console.error(error.status) 
    }
}
//----- render watering
export const renderWatering = async ()=>{
    try {
        let waterings = await getPlantWatering()
        waterings.forEach(watering => {
            dashWateringFilter.innerHTML += `<option >${watering}</option>`
            console.log(watering)
        });
       
    } catch (error) {
        
    }
}


