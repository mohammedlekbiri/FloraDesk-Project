import { plantarray } from "./helper.js";




///-------create plant 


export const createPlant = (plantInfos={} , data=[])=>{
    const plant = {
      id : `plt-${data.length + 1}`,
      name : `${plantInfos.name}`,
      scientificName : `${plantInfos.scientificName}`,
      category : `${plantInfos.category}`,
      exposition : `${plantInfos.exposition}`,
      watering : `${plantInfos.watering}`,
      quantity : Number(plantInfos.quantity),
      price :Number(plantInfos.price),
      image : `${plantInfos.image}`
    }
  data.push(plant)
  console.log(plant)
  console.log(data);
  
}



///-------delete plant 


const plantDlt = (item={action,target},plants)=>{
    
}




///-----------modify plant 