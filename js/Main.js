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
  // console.log(e.targetID)
  // console.log(res);
  const plants = await plantarray();
  
  if (res.action == "edit") {
    plantForm.reset();
    PlantDialog.showModal()
    
    modifyPlant(res.targetID);
  } else {
    const confirmation = await deleteSwal()
    if(confirmation){
      console.log('hi this is it ');
      
      console.log(res.target);
      
      deletePlant(res.target);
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
  console.log(e.target.classList)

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
    // console.log(card);
    // console.log(actionBtn);
    // console.log(selectedPlant);
    

    if (!actionBtn || !card) return;
    return { action: actionBtn.dataset.action, targetID: actionBtn.dataset.id ,target: selectedPlant };
    // console.log(action)
  } catch (err) {
    console.error(err.message);
  }
};
