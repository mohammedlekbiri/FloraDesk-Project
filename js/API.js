



const fetchdata = async ()=>{
    try {
        const response = await fetch("../Data/plants.JSON")
        const data = await response.json()
        console.log(data)
    } catch (error) {
        throw console.error(error.response) 
    }
}
fetchdata()