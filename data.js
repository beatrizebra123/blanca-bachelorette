// =====================================================================
//  DATOS DE LA WEB
//  Todo lo que se ve en la web sale de aquí. Puedes:
//   a) Editarlo a mano en este archivo, o
//   b) Usar el botón "✎ Editar" de la web, añadir cosas y luego pulsar
//      "Descargar data.js" y sustituir este archivo en GitHub.
// =====================================================================
window.DATA = {
  "settings": {
    "bride": "Blanca",
    "destination": "Scotland",
    "groupSize": 10,
    "startDate": "2027-05-27",
    "note": "Chicas, no me puedo creer que esto esté pasando. Si estás leyendo esto es que alguien se ha currado muchísimo la organización y yo ya estoy emocionada.\n\nEste finde es todo lo que podía pedir: buen tiempo (cruzamos los dedos), la mejor compañía y ni un solo plan que implique madrugar."
  },
  "housing": [
    {
      "id": "h1",
      "name": "The Fife Arms",
      "location": "Braemar, Cairngorms",
      "owner": "Nora",
      "image": "https://thefifearms.com/wp-content/uploads/2025/12/gallery-12-1024x573.jpg",
      "link": "https://thefifearms.com",
      "priceTotal": 0,
      "beds": 16,
      "notes": "En standby. Propuesta de grupo recibida para el jueves 27 de mayo de 2027.\n8 habitaciones disponibles (todas para 2 personas):\n· 1 × Nature and Poetry\n· 5 × Victoriana Suite\n· 2 × Royal Suite",
      "chosen": false
    },
    {
      "id": "h2",
      "name": "WildLand: Aldourie Castle o Hope Lodge",
      "location": "Loch Ness, Highlands",
      "owner": "Nora",
      "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/View_of_Aldourie_Castle_-_geograph.org.uk_-_6790495.jpg/1280px-View_of_Aldourie_Castle_-_geograph.org.uk_-_6790495.jpg",
      "link": "https://wildland.scot",
      "priceTotal": 0,
      "beds": 0,
      "notes": "En standby. Para nuestras fechas están libres Aldourie Castle y Hope Lodge (recién abierta); Kinloch Lodge ya está reservada.\nHope Lodge incluye cada día actividades guiadas (programa «Daily Rhythms»).\nNora tiene los folletos y las tarifas de 2027 de las dos.",
      "chosen": false
    },
    {
      "id": "h3",
      "name": "Balcarres Estate: West Muircambus Farmhouse",
      "location": "Colinsburgh, Fife (East Neuk)",
      "owner": "Beatriz y Julián",
      "image": "https://images.squarespace-cdn.com/content/v1/63bf73aae49f374883c76216/e5802042-e63b-4d25-b406-bffcc0deddce/1B6A7218.jpg",
      "link": "https://www.balcarresestate.com/west-muircambus-farmhouse",
      "priceTotal": 0,
      "beds": 10,
      "notes": "En standby. Granja junto al mar sobre Largo Bay: 5 habitaciones (4 con baño), vistas al mar, barbacoa y hoguera. Máximo 10 personas.\nLa finca tiene otras 4 casitas para 2–4 personas más.\nPrecio: pedir presupuesto (stay@balcarresestate.co.uk).",
      "chosen": false
    }
  ],
  "activities": [
    {
      "id": "a1",
      "day": "2027-05-27",
      "time": "18:00",
      "title": "Llegada y welcome drinks",
      "place": "En la casa",
      "price": 0,
      "link": "",
      "notes": "Ejemplo",
      "chosen": true
    },
    {
      "id": "a2",
      "day": "2027-05-28",
      "time": "11:00",
      "title": "Barco / catamarán",
      "place": "Por confirmar",
      "price": 65,
      "link": "",
      "notes": "Ejemplo de opción",
      "chosen": false
    },
    {
      "id": "a3",
      "day": "2027-05-28",
      "time": "11:00",
      "title": "Día de spa",
      "place": "Por confirmar",
      "price": 50,
      "link": "",
      "notes": "Ejemplo de opción",
      "chosen": false
    },
    {
      "id": "a4",
      "day": "2027-05-29",
      "time": "21:30",
      "title": "Cena de gala + fiesta",
      "place": "Por confirmar",
      "price": 80,
      "link": "",
      "notes": "Ejemplo",
      "chosen": false
    },
    {
      "id": "a5",
      "day": "2027-05-30",
      "time": "13:00",
      "title": "Brunch de despedida",
      "place": "Por confirmar",
      "price": 30,
      "link": "",
      "notes": "Ejemplo",
      "chosen": false
    }
  ],
  "flights": [
    {
      "id": "f1",
      "name": "Ejemplo: Blanca",
      "direction": "Llegada",
      "day": "2027-05-27",
      "flight": "IB0000",
      "route": "MAD → ???",
      "time": "16:30"
    }
  ],
  "transport": [
    {
      "id": "t1",
      "title": "Aeropuerto → casa",
      "detail": "Ejemplo: minivan reservada para el grupo. Quedamos en la salida de llegadas.",
      "price": 15
    },
    {
      "id": "t2",
      "title": "Moverse allí",
      "detail": "Ejemplo: taxis / alquiler de coche. Completar.",
      "price": 0
    }
  ],
  "merch": [
    {
      "id": "m1",
      "title": "Camisetas",
      "description": "Las está haciendo ANALISA. Diseño por decidir: pasadle vuestra talla.",
      "price": 0,
      "image": ""
    }
  ],
  "options": [
    {
      "id": "p1",
      "cat": "planes",
      "area": "h1",
      "title": "Destilería Royal Lochnagar: tour",
      "price": "£20 / pers",
      "notes": "Tour «Expressions». A ~17 min en coche de Braemar.",
      "link": "https://www.chasingthelongroad.com/scotland/things-to-do-braemar/"
    },
    {
      "id": "p2",
      "cat": "planes",
      "area": "h1",
      "title": "Royal Lochnagar: cata en la bodega",
      "price": "£40 / pers",
      "notes": "Cata de 4 whiskies en el almacén.",
      "link": "https://www.chasingthelongroad.com/scotland/things-to-do-braemar/"
    },
    {
      "id": "p3",
      "cat": "planes",
      "area": "h1",
      "title": "Braemar Castle",
      "price": "£16 / pers",
      "notes": "Visita al castillo. Abre todos los días de mayo a septiembre, 10:00–17:00.",
      "link": "https://www.braemarcastle.co.uk"
    },
    {
      "id": "p4",
      "cat": "planes",
      "area": "h1",
      "title": "Safari en Land Rover por las Highlands",
      "price": "Por confirmar",
      "notes": "Braemar Highland Experience: caminos privados por las colinas, con ciervos, águilas y urogallos.",
      "link": "https://www.visitcairngorms.com/listing/1556/braemar-highland-experience/"
    },
    {
      "id": "p5",
      "cat": "planes",
      "area": "h1",
      "title": "Wild swimming / paseo guiado",
      "price": "Por confirmar",
      "notes": "Wild Braemar: baño en agua salvaje guiado, rutas a pie y talleres creativos.",
      "link": "https://www.visitcairngorms.com/listing/2869/wild-braemar/"
    },
    {
      "id": "p6",
      "cat": "planes",
      "area": "h1",
      "title": "Pack hen weekend Cairngorms",
      "price": "£300 / pers",
      "notes": "Cairngorms Activities: 2 noches, mínimo 12 personas (precio para 12–16). No está claro que sea en Braemar: preguntar.",
      "link": "https://www.cairngormsactivities.co.uk/hen-parties"
    },
    {
      "id": "p7",
      "cat": "planes",
      "area": "h1",
      "title": "Barranquismo + cata de whisky",
      "price": "£105 / pers",
      "notes": "«Wet, Wild & Whisky» en Aviemore (lejos de Braemar): barranquismo y cata en Dalwhinnie.",
      "link": "https://www.activeoutdoorpursuits.com/aviemore-cairngorms-outdoor-activities/outdoor-activities-for-groups/stag-hen-weekends-in-aviemore/"
    },
    {
      "id": "p8",
      "cat": "planes",
      "area": "h2",
      "title": "Hope Lodge: Daily Rhythms",
      "price": "Incluido",
      "notes": "Si elegimos Hope Lodge, cada día incluye actividades guiadas (Nora tiene el folleto).",
      "link": "https://wildland.scot"
    },
    {
      "id": "p9",
      "cat": "planes",
      "area": "h2",
      "title": "Playa de Dores + Dores Inn",
      "price": "Gratis",
      "notes": "Playa en el lago, al lado de Aldourie. El parking es para clientes del Dores Inn.",
      "link": ""
    },
    {
      "id": "p10",
      "cat": "planes",
      "area": "h2",
      "title": "Crucero por el Loch Ness (50 min)",
      "price": "desde £25 / pers",
      "notes": "Sale de Clansman Harbour, con vistas a Urquhart Castle.",
      "link": "https://lochnesscruises.org/"
    },
    {
      "id": "p11",
      "cat": "planes",
      "area": "h2",
      "title": "Crucero + Urquhart Castle",
      "price": "desde £57 / pers",
      "notes": "Media jornada desde Inverness: autobús, barco y visita al castillo.",
      "link": "https://lochnesscruises.org/"
    },
    {
      "id": "p12",
      "cat": "planes",
      "area": "h2",
      "title": "Barco privado con patrón",
      "price": "desde £800 / grupo",
      "notes": "Barco solo para nosotras por el lago.",
      "link": "https://lochnesscruises.org/"
    },
    {
      "id": "p13",
      "cat": "planes",
      "area": "h2",
      "title": "Canoa guiada por el Loch Ness",
      "price": "£30 (1 h) · £54 (2 h) / pers",
      "notes": "Sale de Fort Augustus. Los precios cambian según temporada.",
      "link": "https://www.visitscotland.com/info/tours/canoe-explorer-tour-loch-ness-1a3a5d56"
    },
    {
      "id": "p14",
      "cat": "planes",
      "area": "h2",
      "title": "Kayak media jornada",
      "price": "desde £240",
      "notes": "Explore Highland. Confirmar si el precio es por persona o por grupo.",
      "link": "http://www.explorehighland.com/paddle-loch-ness/"
    },
    {
      "id": "p15",
      "cat": "planes",
      "area": "h3",
      "title": "Barco a la Isle of May",
      "price": "£45 / pers",
      "notes": "Sale de Anstruther, con desembarco (frailecillos en mayo). Vuelta sin bajar: £35.",
      "link": "https://www.isleofmayboattrips.co.uk/trips-php"
    },
    {
      "id": "p16",
      "cat": "planes",
      "area": "h3",
      "title": "Kingsbarns Distillery: tour",
      "price": "£25 / pers",
      "notes": "Unos 60 min, con cata de 3 whiskies. Cerca de St Andrews.",
      "link": "https://www.getyourguide.com/kingsbarns-distillery-l130963/"
    },
    {
      "id": "p17",
      "cat": "planes",
      "area": "h3",
      "title": "Paddle surf / kayak en Elie",
      "price": "£25 / h · £35 / 2 h",
      "notes": "Elie Watersports: alquiler de tabla o kayak. Clase de paddle surf ~£35 / h. El traje de neopreno se paga aparte.",
      "link": "https://www.eliewatersports.co.uk/prices/"
    },
    {
      "id": "p18",
      "cat": "planes",
      "area": "h3",
      "title": "Elie Chain Walk",
      "price": "Gratis",
      "notes": "Ruta por las rocas de la costa agarradas a cadenas. Mirar las mareas antes.",
      "link": ""
    },
    {
      "id": "p19",
      "cat": "planes",
      "area": "h3",
      "title": "Ruta por los pueblos del East Neuk",
      "price": "Gratis",
      "notes": "Elie → St Monans → Pittenweem → Anstruther (fish & chips) → Crail.",
      "link": "https://twoscotsabroad.com/east-neuk-scotland-fife-s-fishing-villages-from-elie-to-crail/"
    },
    {
      "id": "p20",
      "cat": "planes",
      "area": "h3",
      "title": "Golf en St Andrews / Dumbarnie Links",
      "price": "Por confirmar",
      "notes": "Dumbarnie Links está pegado a la casa.",
      "link": ""
    },
    {
      "id": "j1",
      "cat": "juegos",
      "area": "",
      "title": "¿Quién conoce mejor a Blanca?",
      "price": "",
      "notes": "Quiz sobre la novia. La que más acierte, gana premio.",
      "link": ""
    },
    {
      "id": "j2",
      "cat": "juegos",
      "area": "",
      "title": "Retos de la novia",
      "price": "",
      "notes": "Lista de retos que Blanca tiene que cumplir durante la noche.",
      "link": ""
    },
    {
      "id": "j3",
      "cat": "juegos",
      "area": "",
      "title": "Mr & Mrs",
      "price": "",
      "notes": "Preguntamos antes al novio y Blanca tiene que adivinar sus respuestas. Cada fallo, un chupito.",
      "link": ""
    },
    {
      "id": "j4",
      "cat": "juegos",
      "area": "",
      "title": "Bingo de la despedida",
      "price": "",
      "notes": "Cartones con cosas que pueden pasar en la noche. La primera en completar línea gana.",
      "link": ""
    },
    {
      "id": "j5",
      "cat": "juegos",
      "area": "",
      "title": "Yo nunca",
      "price": "",
      "notes": "El clásico, con preguntas preparadas sobre Blanca y el grupo.",
      "link": ""
    },
    {
      "id": "j6",
      "cat": "juegos",
      "area": "",
      "title": "Búsqueda del tesoro",
      "price": "",
      "notes": "Pistas por el pueblo o la casa hasta llegar a la sorpresa final.",
      "link": ""
    },
    {
      "id": "j7",
      "cat": "juegos",
      "area": "",
      "title": "Concurso de looks",
      "price": "",
      "notes": "Cada noche un dress code y votamos el mejor look.",
      "link": ""
    },
    {
      "id": "j8",
      "cat": "juegos",
      "area": "",
      "title": "Karaoke battle",
      "price": "",
      "notes": "Por equipos. La novia es jurado.",
      "link": ""
    },
    {
      "id": "r1",
      "cat": "restaurantes",
      "area": "h1",
      "title": "Clunie Dining Room (Fife Arms)",
      "price": "£70–95 / pers",
      "notes": "Restaurante del hotel, recomendado por Michelin. Cena de 3 platos con vino. Reservar con antelación.",
      "link": "https://thefifearms.com/eat-drink/the-clunie-dining-room/"
    },
    {
      "id": "r2",
      "cat": "restaurantes",
      "area": "h1",
      "title": "The Flying Stag (Fife Arms)",
      "price": "££",
      "notes": "El pub del hotel: comida de pub de buena calidad y mucho ambiente. Suele llenarse, mejor reservar.",
      "link": "https://www.tripadvisor.com/Restaurant_Review-g551904-d1933461-Reviews-The_Clunie_Dining_Room-Braemar_Aberdeenshire_Scotland.html"
    },
    {
      "id": "r3",
      "cat": "restaurantes",
      "area": "h2",
      "title": "The Dores Inn",
      "price": "££",
      "notes": "Al lado de Aldourie, a orillas del Loch Ness. Comida escocesa a buen precio.",
      "link": "https://www.tripadvisor.co.uk/Restaurant_Review-g186543-d1317875-Reviews-Dores_Inn-Inverness_Scottish_Highlands_Scotland.html"
    },
    {
      "id": "r4",
      "cat": "restaurantes",
      "area": "h2",
      "title": "Rocpool (Inverness)",
      "price": "£24–46 / pers",
      "notes": "Brasserie junto al río, recomendada por Michelin. Reservar antes.",
      "link": "https://guide.michelin.com/gb/en/highland/inverness/restaurant/rocpool"
    },
    {
      "id": "r5",
      "cat": "restaurantes",
      "area": "h2",
      "title": "The Kitchen Brasserie (Inverness)",
      "price": "2 platos desde £25",
      "notes": "La cena seria con mejor precio de Inverness.",
      "link": "https://www.venturehighland.com/blog/best-restaurants-inverness"
    },
    {
      "id": "r6",
      "cat": "restaurantes",
      "area": "h3",
      "title": "The Ship Inn (Elie)",
      "price": "££",
      "notes": "Pub de marisco en la playa de Elie.",
      "link": "https://www.thingstodopost.org/where-to-eat-in-elie-the-best-restaurants-and-bars-103027"
    },
    {
      "id": "r7",
      "cat": "restaurantes",
      "area": "h3",
      "title": "The Cellar (Anstruther)",
      "price": "££££",
      "notes": "El más fino del East Neuk. Para una cena especial.",
      "link": "https://www.opentable.com/neighborhood/uk/angus/fife/anstruther-restaurants"
    },
    {
      "id": "r8",
      "cat": "restaurantes",
      "area": "h3",
      "title": "Anstruther Fish Bar",
      "price": "~£20 / pers",
      "notes": "Fish & chips famoso. Plan barato y divertido.",
      "link": "https://wanderlog.com/list/geoCategory/200798/where-to-eat-best-restaurants-in-anstruther"
    },
    {
      "id": "b1",
      "cat": "bares",
      "area": "h1",
      "title": "Elsa's Bar (Fife Arms)",
      "price": "£££",
      "notes": "El bar de cócteles del hotel.",
      "link": "https://thefifearms.com"
    },
    {
      "id": "b2",
      "cat": "bares",
      "area": "h1",
      "title": "The Flying Stag",
      "price": "££",
      "notes": "Pub con ambiente para la primera copa.",
      "link": ""
    },
    {
      "id": "b3",
      "cat": "bares",
      "area": "h2",
      "title": "The Dores Inn",
      "price": "££",
      "notes": "Copas con vistas al lago, a 5 min de la casa.",
      "link": ""
    },
    {
      "id": "b4",
      "cat": "bares",
      "area": "h2",
      "title": "Hootananny (Inverness)",
      "price": "££",
      "notes": "Pub con música en directo.",
      "link": ""
    },
    {
      "id": "b5",
      "cat": "bares",
      "area": "h2",
      "title": "Black Isle Bar (Inverness)",
      "price": "££",
      "notes": "Cervezas artesanas y terraza.",
      "link": ""
    },
    {
      "id": "b6",
      "cat": "bares",
      "area": "h3",
      "title": "Buck's Bar (St Andrews)",
      "price": "££",
      "notes": "Bar rock'n'roll: cócteles, bourbon y pollo frito. Cócteles con descuento de lunes a miércoles.",
      "link": "https://www.hardens.com/restaurants/st+andrews/"
    },
    {
      "id": "b7",
      "cat": "bares",
      "area": "h3",
      "title": "The Criterion (St Andrews)",
      "price": "££",
      "notes": "Bar céntrico y animado.",
      "link": ""
    },
    {
      "id": "b8",
      "cat": "bares",
      "area": "h3",
      "title": "The Ship Inn (Elie)",
      "price": "££",
      "notes": "Copas al atardecer en la playa.",
      "link": ""
    }
  ]
};
