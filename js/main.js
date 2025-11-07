var searchInput = document.getElementById("searchInput");
var findBtn = document.getElementById("findBtn");
var weatherRow = document.getElementById("weatherRow");
window.addEventListener("load", function() {
    getWeather("Cairo");
});
findBtn.addEventListener("click", function() {
    var city = searchInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});
async function getWeather(city) {
    try {
        var response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=12f199883b8f4af3959153217250711&q=${city}&days=3`);
        var data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.log("Error:", error);
    }
}


function displayWeather(data) {
    var forecast = data.forecast.forecastday;

    var cartona = "";
    forecast.forEach((f) => {
        var date = new Date(f.date);
        var dayName = date.toLocaleDateString("en-US", { weekday: "long" });
        var monthName = date.toLocaleString("en-US", { month: "long" });

        cartona += `
        <div class="col-md-4 text-center border p-3 rounded">
            <h5 class="fw-bold">${dayName}</h5>
            <p class="text-muted mb-1">${date.getDate()} ${monthName}</p>
            <i class="${getWeatherIcon(f.day.condition.text.toLowerCase())} fs-1 text-warning"></i>
            <h3 class="my-2">${f.day.avgtemp_c}°C</h3>
            <p class="mb-1">${f.day.condition.text}</p>
            <p class="mb-1"><i class="fa-solid fa-wind"></i> ${f.day.maxwind_kph} km/h</p>
            <p><i class="fa-solid fa-umbrella"></i> ${f.day.daily_chance_of_rain}%</p>
        </div>
        `;
    });

    weatherRow.innerHTML = `
      <h3 class="text-center mb-4">${data.location.name}</h3>
      <div class="row justify-content-center">
        ${cartona}
      </div>
    `;
}

function getWeatherIcon(condition) {
    if (condition.includes("sunny")) return "fa-solid fa-sun";
    if (condition.includes("cloud")) return "fa-solid fa-cloud";
    if (condition.includes("rain")) return "fa-solid fa-cloud-showers-heavy";
    if (condition.includes("snow")) return "fa-solid fa-snowflake";
    if (condition.includes("storm")) return "fa-solid fa-bolt";
    return "fa-solid fa-cloud-sun";
}