const form = document.querySelector("form");
const loader = document.querySelector(".loader");
const error = document.querySelector(".error");
const weatherBox = document.querySelector(".weather");

const cityElm = document.querySelector(".city");
const tempElm = document.querySelector(".temp");
const descElm = document.querySelector(".desc");
const humidityElm = document.querySelector(".humidity");
const windElm = document.querySelector(".wind");

const showWeather = (data) => {
    weatherBox.classList.remove("hidden");
    cityElm.textContent = `${data.name}, ${data.sys.country}`;
    tempElm.textContent = `${Math.round(data.main.temp)}°C`;
    descElm.textContent = data.weather[0].description;
    humidityElm.textContent = `Humidity: ${data.main.humidity}%`;
    windElm.textContent = `Wind: ${data.wind.speed} m/s`;
};

const getWeather = async (city) => {
    try {
        loader.classList.remove("hidden");
        weatherBox.classList.add("hidden");
        error.classList.add("hidden");

        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3273e9bf653472c48a13305a011f683b&units=metric`);
        if (!res.ok) throw new Error(`${city} not found`);

        const data = await res.json();
        showWeather(data);
    } catch (err) {
        error.classList.remove("hidden");
        error.textContent = err.message;
    } finally {
        loader.classList.add("hidden");
    }
};

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = new FormData(form).get("city");
    if (!city.trim()) return;
    getWeather(city);
    form.reset();
});
