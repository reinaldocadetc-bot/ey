const temperatura = document.getElementById("temperatura");

async function obtenerTemperatura() {
  try {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=18.4861&longitude=-69.9312&current_weather=true";
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    temperatura.textContent = datos.current_weather.temperature + " C";
  } catch (error) {
    temperatura.textContent = "Error al cargar";
  }
}

obtenerTemperatura();
