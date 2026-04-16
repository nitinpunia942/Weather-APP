
async function Getweather() {

    const city = document.getElementById('city').value;

    if (city === "") {
        alert("Enter location!!!");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=d62783a4a42f4a758b065810260704&q=${city}&aqi=yes`;

    try {
        document.getElementById("result").innerHTML = "Loading please wait...";

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            document.getElementById('result').innerHTML = data.error.message;
            return;
        }

        let temp = data.current.temp_c;

        
        if (temp > 25) {
            document.body.style.background = "rgb(218, 90, 12)";
        } else {
            document.body.style.background = " rgb(23, 184, 212)";
        }

    
        document.getElementById('result').innerHTML = `
            <h2>
                <img src="https:${data.current.condition.icon}">
            </h2>
            <h2 class="name">${data.location.name}, ${data.location.country}</h2>
            <h2>Temperature 🌡 : ${temp}°C</h2>
            <h2>Feels like 🌡 : ${data.current.feelslike_c}°C</h2>
            <h2>Humidity  💧: ${data.current.humidity}%</h2>
        `;

    } catch (error) {
        document.getElementById("result").innerHTML = "❌Error fetching data";
    }
}
