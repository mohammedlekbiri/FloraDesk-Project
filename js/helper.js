import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm"
import { fetchdata, plantsPath } from "./API.js";
import { saveData, getData, resetData } from "./LocalStorage.js";

///---------
export const plantarray = async () => {
  try {
    const storedPlants = getData("plants");

    //---- check if localstored plants exist 

    if (Array.isArray(storedPlants) && storedPlants.length > 0) {
      return storedPlants;
    }

    //------ first time user visit
    
    const data = await fetchdata(plantsPath);
    const plantArray = data.plants;
    saveData("plants", plantArray);
    return plantArray;
  } catch (error) {
    console.error(error.message);
    return []
};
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

//--------- parse data in form entries for modify

export const getPlanData = ()=>{
    
}