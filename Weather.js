const APIKEY = "29902305bfaaf7f5da62490d20f7d5b3";
const searchBox = document.getElementById("city");
const searchBtn = document.getElementById("btn");
async function checkWeather(city) {
    const URL =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`;
    const res = await fetch(URL);
    const data = await res.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
    Math.floor(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML =
    data.main.humidity + "%";
    document.querySelector(".wind").innerHTML =
    data.wind.speed + " Km/h";
}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
searchBox.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});