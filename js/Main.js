import { fetchdata } from "./API.js";
import { dashPlantsContainer,
        heroAddPlantBtn,
        plantForm,
        PlantDialog,
        confirmAddPlant,
        cancelDialogBtn,
        closeDialog,
 } from "./DOM.js";
import { renderPlant } from "./UI.js";
import { createPlant } from "./CRUD.js";
import { plantarray } from "./helper.js";

//----------event listeners

document.addEventListener("DOMContentLoaded", () => {
  renderPlant();
});

dashPlantsContainer.addEventListener("click", (e) => {
  
    
});
  //------dialog opening and closing
heroAddPlantBtn.addEventListener('click', ()=>{
    plantForm.reset()
    PlantDialog.showModal()
})

closeDialog.addEventListener("click", ()=>{
    PlantDialog.close()
})
cancelDialogBtn.addEventListener('click', ()=>{
    PlantDialog.close()
})
  //---dialog form submit
plantForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(plantForm);

  const plantData = {  
    id: "" ,                                                                               
    name: formData.get("name"),                                                                         
    scientificName: formData.get("scientificName"),
    category : formData.get("category"),                   
    exposition: formData.get("exposure"),
    watering: formData.get("watering"),  
    quantity: parseInt(formData.get("quantity"), 10), 
    price: parseFloat(formData.get("price")),
    image: formData.get("image").size > 0 ? formData.get("image") : null
  };

  console.log("New Plant Data:", plantData);
  createPlant(plantData, plantarray );
  PlantDialog.close();
});



///----------- return the selected 

const plantAction = (e)=>{
    try {
    const card = e.target.closest("[data-id]");
    const actionBtn = e.target.closest("[data-action]");
    console.log(card);
    console.log(actionBtn);

    if (!actionBtn || !card) return;
    const item = {action : actionBtn.dataset.action, target : actionBtn.dataset.id}
    console.log(action);
    // console.log(action)
  } catch (err) {
    console.error(err.message);
  }
}


