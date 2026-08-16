// let input = document.getElementById("input-city");
let searchButton = document.getElementById("search")
let result = document.getElementById("result");


// 829155ae10a44baeb5dd5e2fc3ab7a92

searchButton.addEventListener("click", () => {

    let input = document.getElementById("input-city").value;
    // console.log(input);

    async function getdata() {
        const api_key = `7c625df670e8d3e3e70b4307aba73fc8`;
        const api_data = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${api_key}`;

        // const api_data = "https://api.openweathermap.org/data/2.5/weather"
        // const api_key = "829155ae10a44baeb5dd5e2fc3ab7a92";
        console.log(api_data);

        const response = await fetch(api_data);
        const data = await response.json();
        console.log(data);

        let temperature = (data.main.temp = 300 - 273.1).toFixed(1);
        result.innerHTML = (`<h2>Country : ${data.sys.country}</h2>
        <h3>City: ${data.name}</h3>
        <p>Temperature: ${data.main.temp = temperature} </p>
        <p>Humidity: ${data.main.humidity} </p>
        <p>Description: ${data.weather[0].description} </p>`)

    };
    getdata();
});
