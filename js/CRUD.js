import { plantarray } from "./helper.js";
import { saveData, getData, resetData } from "./LocalStorage.js";
import {
  plantForm,
  PlantDialog,
  plantName,
  plantScientificName,
  plantExposure,
  plantIrrigation,
  plantquantity,
  plantPricePerUnit,
  plantCategory,
  confirmAddPlant,
  formActionText
} from "./DOM.js";
import { renderPlant } from "./UI.js";
import { updatePlantsView } from "./Main.js";
let editID = null;
///-------create plant

export const createPlant = async () => {
  try {
    const plants = await plantarray();

    const formData = new FormData(plantForm);
    
    const plant = {
      id: `plt-${Date.now()}`,
      name: formData.get("name"),
      scientificName: formData.get("scientificName"),
      category: formData.get("category"),
      exposition: formData.get("exposition"),
      watering: formData.get("watering"),
      quantity: parseInt(formData.get("quantity"), 10),
      price: parseFloat(formData.get("price")),
      image: formData.get("image").size > 0 ? formData.get("image") : null,
    };
    if (editID !== null) {
      const updatedPlants = plants.map((p) => (p.id === editID ? { ...p, ...plant } : p));
      console.log(updatedPlants);
      console.log("item modified")
      saveData("plants", updatedPlants);
      renderPlant();
       editID = null;
      confirmAddPlant.textContent = "Add Plant";
    }else{
      const updatedPlants = [...plants, plant];
    console.log(updatedPlants);
    console.log("item added")
    console.log(plant);
    saveData("plants", updatedPlants);
    renderPlant();}
    
  } catch (error) {
    console.error(error.message + error.stack);
  }
 
};

///-------delete plant

export const deletePlant = async (item) => {
  try {
    const plants = await plantarray();
    // console.log(plants);
    console.log(item.dataset.id);
    console.log(plants);
    

    const newArray = plants.filter((plant) => plant.id !== item.dataset.id);
    console.log(newArray);
    
    saveData("plants", newArray);
    let seeplants = getData("plants") 
    console.log(seeplants)
    renderPlant();
    
    return newArray;
  } catch (error) {
    console.error(error.message);
    
  }
};

///-----------modify plant

export const modifyPlant = async (id) => {
  try {
    const plants = await plantarray();
    console.log(plants);
    formActionText.textContent = "Modify a plant"
    const plantToModify = plants.filter((p) => {
      return p.id == id;
    });
    console.log(plantToModify[0]);

    // const formData = new FormData(plantForm);
    editID = plantToModify[0].id 
    plantName.value = plantToModify[0].name;
    plantScientificName.value = plantToModify[0].scientificName;
    plantCategory.value = plantToModify[0].category;
    plantExposure.value = plantToModify[0].exposition;
    plantIrrigation.value = plantToModify[0].watering;
    plantquantity.value = plantToModify[0].quantity;
    plantPricePerUnit.value = plantToModify[0].price;

    confirmAddPlant.textContent = "Modify";
    
  } catch (error) {
    console.error(error.name + error.status);
  }
};
