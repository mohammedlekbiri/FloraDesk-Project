import { fetchdata } from "./API.js";
import {
  dashPlantsContainer,
  heroAddPlantBtn,
  plantForm,
  PlantDialog,
  confirmAddPlant,
  cancelDialogBtn,
  closeDialog,
  plantEditBtn,
  plantDltBtn,
} from "./DOM.js";
import { renderPlant } from "./UI.js";
import { createPlant, deletePlant, modifyPlant } from "./CRUD.js";
import { plantarray, createSwal, modifySwal, deleteSwal } from "./helper.js";
import { saveData } from "./LocalStorage.js";

//----------event listeners

//-------initial plants load
document.addEventListener("DOMContentLoaded", () => {
  renderPlant();
});
//------- add plant event listener

//-------modify or delete plant event listeners
dashPlantsContainer.addEventListener("click",async (e) => {
  const res = plantAction(e);
  // console.log(e.target)
  // console.log(res);
  
  
  if (res.action == "edit") {
    plantForm.reset();
    PlantDialog.showModal()
    // getPlantData()
    // modifySwal()
      // plantForm.reset();
    modifyPlant(res.target,{
      "id": "plt-089",
      "name": "Impstor Noir",
      "scientificName": "Aeonium arboreum",
      "category": "Succulente",
      "exposition": "Plein soleil",
      "watering": "Faible",
      "quantity": 2,
      "price": 2,
      "image": "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?auto=format&fit=crop&w=600&q=80"
    });
  } else {
    const confirmation = await deleteSwal()
    if(confirmation){
      console.log('hi this is it ');
      
      console.log(res.target);
      
      deletePlant(res.target)
      renderPlant()
    }

    
  }
});
//------dialog opening and closing
heroAddPlantBtn.addEventListener("click", () => {
  plantForm.reset();
  PlantDialog.showModal();
});

closeDialog.addEventListener("click", () => {
  PlantDialog.close();
});
cancelDialogBtn.addEventListener("click", () => {
  PlantDialog.close();
});
//---dialog form submit
plantForm.addEventListener("submit", (e) => {
  e.preventDefault();

  createPlant();
  PlantDialog.close();
  createSwal()
  renderPlant();
});

///----------- return the selected plant

const plantAction = (e) => {
  try {
    const card = e.target.closest("[data-id]");
    const actionBtn = e.target.closest("[data-action]")
    const selectedPlant = e.target.closest(".plantCard");
    console.log(card);
    console.log(actionBtn);

    if (!actionBtn || !card) return;
    return { action: actionBtn.dataset.action, target: actionBtn.dataset.id };
    // console.log(action)
  } catch (err) {
    console.error(err.message);
  }
};
