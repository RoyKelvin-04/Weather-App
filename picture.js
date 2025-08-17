const API_KEY='51830360-6c1e464ea03d439d227213565'

const cityDiv = document.querySelector(".current-weather")
export const getImage = async function getImage(location){
    const url = `https://pixabay.com/api/?key=${API_KEY}&q=${location}`;
    try{
        const response = await fetch(url);
        const data = await response.json();
        setImage(data)
    }catch(err){
        console.log(err)
    }
}
const setImage = async function setImage(data){
    if (data.hits.length > 0) {
        const url = data.hits[0].webformatURL;
        cityDiv.style.backgroundImage = `url('${url}')`;
    } else {
        cityDiv.style.backgroundImage = "";
    }
}






