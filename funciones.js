function filtrarActividades() {
    let selectMunicipio = document.getElementById("municipios");
    let selectActividad = document.getElementById("actividades");
  
    // Obtener el valor seleccionado del municipio
    let municipioSeleccionado = selectMunicipio.value;
  
    // Limpiar las opciones actuales del select de actividades
    selectActividad.innerHTML = "";
  
    // Agregar opciones de actividades dependiendo del municipio seleccionado
    if (municipioSeleccionado === "vega") {
      agregarOpcion(selectActividad, "Senderismo");
      agregarOpcion(selectActividad, "Piscina");
      agregarOpcion(selectActividad, "Rio");
      agregarOpcion(selectActividad, "Miradores");
      agregarOpcion(selectActividad, "Restaurantes");
      agregarOpcion(selectActividad, "Tunas");
      agregarOpcion(selectActividad, "Bandas");

    } else if (municipioSeleccionado === "villeta") {
      agregarOpcion(selectActividad, "Torrentismo");
      agregarOpcion(selectActividad, "canotaje");
      agregarOpcion(selectActividad, "Piscina");
      agregarOpcion(selectActividad, "Reinado Nacional de la panela");
      agregarOpcion(selectActividad, "Rio");
      agregarOpcion(selectActividad, "Senderismo");
      agregarOpcion(selectActividad, "Cabalgatas");

    } else if (municipioSeleccionado === "nocaima") {
        agregarOpcion(selectActividad, "Senderismo");
        agregarOpcion(selectActividad, "Rio");
        agregarOpcion(selectActividad, "Piscina");
        agregarOpcion(selectActividad, "Torrentismo");
        agregarOpcion(selectActividad, "Festival Vallenato");
        agregarOpcion(selectActividad, "Reinado Departamental de la Panela");

    }else if (municipioSeleccionado === "san francisco") {
        agregarOpcion(selectActividad, "Avistamiento de aves");
        agregarOpcion(selectActividad, "Senderismo");
        agregarOpcion(selectActividad, "Piscinas ");
        agregarOpcion(selectActividad, "Miradores");

    }else if (municipioSeleccionado === "vergara") {
        agregarOpcion(selectActividad, "Cannopy");
        agregarOpcion(selectActividad, "Senderismo");
        agregarOpcion(selectActividad, "Torrentismo");
        agregarOpcion(selectActividad, "Piscinas");
        agregarOpcion(selectActividad, "Fiestas de la Virgen del carmen");
        agregarOpcion(selectActividad, "Restaurantes");

    }else if (municipioSeleccionado === "nimaima") {
        agregarOpcion(selectActividad, "Rafting");
        agregarOpcion(selectActividad, "Canotaje");
        agregarOpcion(selectActividad, "Torrentismo");
        agregarOpcion(selectActividad, "Cannopy");
        agregarOpcion(selectActividad, "Piscinas");
        agregarOpcion(selectActividad, "Fiestas de Reyes Magos");
        agregarOpcion(selectActividad, "Rio");
        agregarOpcion(selectActividad, "Hoteles y Restaurantes");
        agregarOpcion(selectActividad, "Senderismo");

    }else if (municipioSeleccionado === "sasaima") {
        agregarOpcion(selectActividad, "Lugares historicos");
        agregarOpcion(selectActividad, "Senderismo");
        agregarOpcion(selectActividad, "Piscinas");
        agregarOpcion(selectActividad, "Bocatoma");
        agregarOpcion(selectActividad, "Parque ecologico");

    }else if (municipioSeleccionado === "utica") 
    {agregarOpcion(selectActividad, "Kayak");
    agregarOpcion(selectActividad, "Rafting");
    agregarOpcion(selectActividad, "Canotaje");
    agregarOpcion(selectActividad, "Cannopy");
    agregarOpcion(selectActividad, "Rio");
    agregarOpcion(selectActividad, "Hoteles");

   
    }else if (municipioSeleccionado === "alban") {
        agregarOpcion(selectActividad, "Senderismo");
        agregarOpcion(selectActividad, "Granjas");
        agregarOpcion(selectActividad, "Parque ecologico");
        agregarOpcion(selectActividad, "Reserva Natural");



    }else if (municipioSeleccionado === "supata") {
        agregarOpcion(selectActividad, "Senderismo");
        agregarOpcion(selectActividad, "Cascadas");
        agregarOpcion(selectActividad, "Jardines");
        agregarOpcion(selectActividad, "Spas");

    }else if (municipioSeleccionado === "quebradanegra") {
        agregarOpcion(selectActividad, "Rio");
    agregarOpcion(selectActividad, "Senderismo");
    agregarOpcion(selectActividad, "Pasadia por construcciones coloniales ");
    agregarOpcion(selectActividad, "Parques de aventuras aereas");

   }else if (municipioSeleccionado === "La Peña") {
    agregarOpcion(selectActividad, "Avistamiento de aves");
    agregarOpcion(selectActividad, "Senderismo");
    agregarOpcion(selectActividad, "Lagunas");
    agregarOpcion(selectActividad, "Kayak");
    
    }
    
  }
  
  function agregarOpcion(select, valor) {
    var opcion = document.createElement("option");
    opcion.value = valor;
    opcion.text = valor;
    select.appendChild(opcion);
  }
  