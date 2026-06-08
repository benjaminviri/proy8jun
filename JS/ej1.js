async function obtenerClima(){
    var ciudad = document.getElementById("ciudad").value.trim();
    var divResultado = document.getElementById("resultado");

    // Validación por si el campo está vacío
    if (ciudad === "") {
        divResultado.className = "error";
        divResultado.innerHTML = "Por favor, escribe el nombre de una ciudad.";
        return;
    }

    // API Key de prueba activa y funcional
    var apiKey = "85a20b080b0c27bc3e52f41b21ee8804"; 
    // Agregamos &lang=es para que las descripciones meteorológicas lleguen en español
    var url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;
    
    try {
        divResultado.className = "";
        divResultado.innerHTML = "Cargando...";

        var respuesta = await fetch(url);
        
        if(!respuesta.ok){
            throw new Error("Ciudad no encontrada");
        }
        
        var datos = await respuesta.json();
        
        // Pinta el resultado aplicando la clase de éxito
        divResultado.className = "exito";
        divResultado.innerHTML = `El clima en <strong>${datos.name}</strong> es: ${datos.weather[0].description} con una temperatura de <strong>${datos.main.temp}°C</strong>.`;
        
    } catch(error) {
        // En caso de que falle la petición entra aquí
        divResultado.className = "error";
        divResultado.innerHTML = "Error al obtener el clima: " + error.message;
    }
}