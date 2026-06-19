const apiKey = "ea5ba85ff2c0d62c35b8cc3840fdb068";

const input = document.querySelector("input");
const button = document.querySelector("button");

button.addEventListener("click", () => {

    const city = input.value;

    if(city === ""){
        alert("Please enter city name");
        return;
    }

  const apiUrl =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
    .then(response => {

        if(!response.ok){
            throw new Error("City not found");
        }

        return response.json();
    })
    .then(data => {

        document.querySelector(".city").innerHTML =
        data.name;

        document.querySelector(".temp").innerHTML =
        data.main.temp + "°C";

        document.querySelector(".humidity").innerHTML =
        "Humidity: " + data.main.humidity + "%";

        document.querySelector(".condition").innerHTML =
        data.weather[0].main;

        let weatherMain = data.weather[0].main;

        let icon = "☀️";

        if(weatherMain === "Rain"){
            icon = "🌧️";
        }
        else if(weatherMain === "Clouds"){
            icon = "☁️";
        }
        else if(weatherMain === "Clear"){
            icon = "☀️";
        }

        document.querySelector(".icon").innerHTML = icon;
    })

    .catch(error => {
        alert("Invalid City Name");
    });

});