// 
const getWeather = async () => {

  const city = $("#cityInput").val();

  try{
    const response = await $.ajax({
      url : `http://127.0.0.1:5000/weather/${encodeURIComponent(city)}`,
      method : "GET",
      datatype : "json"
    });

    $("#weatherResult").html(`
      <h2>${response.city}</h2>
      <p>Temperature : ${response.temperature} °C</p>
      <p>Weather : ${response.weather}</p>
      <p>Humidity : ${response.humidity}%</p>
      <p>Wind Speed : ${response.speed} m/s</p>
      `);
  }
  catch(error){
    const message = error.responseJSON?.error || "Unable to fetch weather data.";
    $("#weatherResult").html(`<p>${message}</p>`);
  }
}

// Enter key event
$("#cityInput").on("keydown", (event) => {
  if(event.key === 'Enter'){
    getWeather();
  }
})
