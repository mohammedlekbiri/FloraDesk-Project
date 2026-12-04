import { plantarray } from "./helper.js";
import { saveData, getData, resetData } from "./LocalStorage.js";
import { plantForm,PlantDialog } from "./DOM.js";
import { renderPlant } from "./UI.js";

///-------create plant

export const createPlant = async () => {
  try {
    const plants = await plantarray();


  const formData = new FormData(plantForm);
  
    const plant = {  
      id: `plt-${Date.now()}` ,                                                                               
      name: formData.get("name"),                                            
      scientificName: formData.get("scientificName"),
      category : formData.get("category"),                   
      exposition: formData.get("exposition"),
      watering: formData.get("watering"),  
      quantity: parseInt(formData.get("quantity"), 10), 
      price: parseFloat(formData.get("price")),
      image: formData.get("image").size > 0 ? formData.get("image") : null
    };

    const updatedPlants = [...plants,plant]
    console.log(updatedPlants);
    console.log(plant);
    saveData("plants", updatedPlants);
    renderPlant();
    
  } catch (error) {
    console.error(error.message);
  }
};

///-------delete plant

export const deletePlant = async (id ) => {
  try {
    const plants = await plantarray();
    console.log(plants);
    console.log(id)
  

    const newArray = plants.filter((plant) => plant.id !== id);
  console.log(newArray);
  saveData("plants", newArray)
  renderPlant();
  return newArray;
  } catch (error) {
    
  }
  
};

///-----------modify plant


export const modifyPlant = (item, )=>{}