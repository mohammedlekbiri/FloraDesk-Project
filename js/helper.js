import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm"
import { fetchdata, plantsPath } from "./API.js";
import { saveData, getData, resetData } from "./LocalStorage.js";
import { formInputs } from "./DOM.js";


///---------get the updated plants data or initialize it in Local Storage

export const plantarray = async () => {
  try {
    const storedPlants = getData("plants");

    //---- check if localstored plants exist 

    if (Array.isArray(storedPlants) && storedPlants.length > 0) {
      return storedPlants;
    }

    //------ first time user visit ( initialize Local Storage)
    
    const data = await fetchdata(plantsPath);
    const plantArray = data.plants;
    saveData("plants", plantArray);
    return plantArray;
  } catch (error) {
    console.error(error.message);
    return []
};
}

////------------- get categories from plants.json
export const getPlantCategories = async ()=>{
    try {
        const plants = await plantarray();
        const categories = []
        // console.log(plants)
        for(const p of plants){
            const category = p.category?.trim()
            if(category && !categories.includes(category)){
                categories.push(p.category)
            }

        }return categories
    } catch (error) {
        console.error(error.message);
        
    }
}
getPlantCategories()    
////------------- get exposures from plants.json
export const getPlantExposures = async ()=>{
    try {
        const plants = await plantarray();
        const exposures = []
        // console.log(plants)
        for(const p of plants){
            const exposure = p.exposition?.trim()
            if(exposure && !exposures.includes(exposure)){
                exposures.push(p.exposition)
            }

        }return exposures
    } catch (error) {
        console.error(error.message);
        
    }
}
getPlantExposures()
////------------- get watering from plants.json
export const getPlantWatering = async ()=>{
    try {
        const plants = await plantarray();
        const waterings = []
        // console.log(plants)
        for(const p of plants){
            const wateringstate = p.watering?.trim()
            if(wateringstate && !waterings.includes(wateringstate)){
                waterings.push(p.watering)
            }

        }return waterings
    } catch (error) {
        console.error(error.message);
        
    }
}
getPlantWatering()

///---------sort function for plants

export const sortPlants = (plants, sortBy="") =>{
  if (!Array.isArray(plants)) return [];
  const copy = [...plants];

  if (sortBy === "a-z") {
    return copy.sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""));
  }

  if (sortBy === "z-a") {
    return copy.sort((a, b) => (b.name ?? "").localeCompare(a.name ?? ""));
  }

  if (sortBy === "H-L") {
    return copy.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
  }

  if (sortBy === "L-H") {
    return copy.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
  }
  

  return copy;
}

////-------- swal for handling CRUD
  const swalWithTailwindButtons = Swal.mixin({
  customClass: {
    confirmButton: "btn btn-success",
    cancelButton: "btn btn-danger"
  },
  buttonsStyling: false
});
const Toast = Swal.mixin({
  toast: true,
  position: 'center',
  iconColor: 'white',
  customClass: {
    popup: 'colored-toast',
  },
  showConfirmButton: false,
  timer: 1500,
  timerProgressBar: true,
})
///------ success Swal


export const createSwal = (itemName = "Plant") => {
  return Toast.fire({
    icon: "success",
    title: `${itemName} added successfully`
  });
};


///-------- confirmationModify Swal


export const modifySwal = async (itemName = "this plant") => {
  const result = await swalWithTailwindButtons.fire({
    title: "Save changes?",
    text: `Do you want to update ${itemName}?`,
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes, save it!",
    cancelButtonText: "Cancel",
    reverseButtons: true
  });

  if (result.isConfirmed) {
    await Toast.fire({
      icon: "success",
      title: "Changes saved"
    });
    return true;
  }

  return false;
};


///--------- confirmationDelete Swal


export const deleteSwal = async (itemName = "this plant") => {
  const result = await swalWithTailwindButtons.fire({
    title: "Are you sure?",
    text: `You won't be able to abort deleting ${itemName}!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    reverseButtons: true
  });

  if (result.isConfirmed) {
    await swalWithTailwindButtons.fire({
      title: "Deleted!",
      text: `${itemName} has been deleted.`,
      icon: "success"
    });
    return true;
  }

  if (result.dismiss === Swal.DismissReason.cancel) {
    await swalWithTailwindButtons.fire({
      title: "Cancelled",
      text: "Your plant is safe :)",
      icon: "error"
    });
  }

  return false;
};

//-------------- regex patterns 

export const patterns = {
  name: /^[\p{L}\p{M}\s'-]{2,50}$/u,
  scientificName : /^[\p{L}\p{M}\s'-]{2,50}$/u,
  price: /^\d+(\.\d{1,2})?$/,
  quantity: /^\d+$/
};

export const validateField = (value ,pattern) =>{
    return pattern.test(String(value).trim())
}
export const renderRegexError = (input,res)=>{
    
    console.log(input.value)
    console.log(res);
    
}

formInputs.forEach(input => {
    input.addEventListener('blur', (e)=>{
        let errormessage = e.target.cl
        console.log(errormessage)
        let input =e.target ; 
        let textToTest = input.value ;
        // console.log(input)
        console.log(textToTest);
       const  res= validateField(textToTest,patterns.name)
        // console.log(res)
         renderRegexError(input,res)
    })

})
