//------ get data from LOcal storage

export function getData(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch(err) {
    console.error(err.message);
    ;
  }
}

//------ save data in localstorage

export const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};


///-------clear data in local storage

export function resetData(){
localStorage.clear();   
}