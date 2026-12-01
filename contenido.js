// =====================================================================
//  CONTENIDO DEL CALENDARIO — este es el único archivo que tienes que editar
// =====================================================================
//
//  Cada día puede llevar cualquiera de estos campos (todos opcionales):
//
//    titulo:      "Texto grande de arriba"
//    texto:       "Tu mensaje. Puedes hacer saltos de línea con \n"
//    foto:        "fotos/dia01.jpg"        (pon la foto en la carpeta fotos/)
//    video:       "videos/dia05.mp4"       (mejor vídeos cortos, de menos de 25 MB)
//    audio:       "audios/dia03.mp3"       (nota de voz o canción)
//    audioTitulo: "Nuestra canción"
//    vale:        { nombre: "Cena romántica", detalle: "Tú eliges el sitio" }
//
//  Los nombres de archivo tienen que coincidir EXACTAMENTE (mayúsculas incluidas).
//  Si una foto todavía no existe, sale un marco bonito de reserva en su lugar.
// =====================================================================

window.CALENDARIO = {
  anio: 2026,
  pie: "con todo mi cariño",

  // Clave para que TÚ puedas probarlo con otras fechas:
  //   tuenlace/?prueba=navidad2026&dia=10     → simula que hoy es 10 de diciembre
  //   tuenlace/?prueba=navidad2026&reset=1    → borra lo abierto en ese móvil
  // Cámbiala por algo que ella no vaya a adivinar.
  clavePrueba: "navidad2026",

  // La luna del pueblo se puede tocar a partir de este día y lleva al regalo final
  luna: { desde: 23, enlace: "https://serninga18.github.io/te-quiero/" },

  dias: [
    /* 1 */ { titulo: "Donde empezó todo", foto: "fotos/dia01.jpg",
              texto: "Bueno amor, qué mejor que empezar este adviento con el primer día en el que nos conocimos. Aunque esta foto es de mucho después, siempre le estaré agradecido a la vida por ese día en el que se te ocurrió escribir ese mensaje a la cuenta del Rayo Vallecano jaja.\n\nParece coña que algo tan bonito haya empezado así y se haya convertido en nuestro día a día, pero siempre te daré las gracias por aquel mensaje, porque sin él quién sabe si estaríamos aquí o no…\n\nY sí… oficialmente esta es la primera foto que nos hicimos juntos, en esos primeros días de verano en la piscina de Consuegra jaja ♥" },
    /* 2 */ { titulo: "La primera vez que te vi", audio: "audios/dia02.mp3", audioTitulo: "Dale al play, amor",
              texto: "Ayer te conté cómo empezó todo con un mensaje… hoy quiero que escuches lo que pensé la primera vez que te vi.\n\nPonte los cascos y escúchame ♥" },
    /* 3 */ { titulo: "Lo que guardo de ti", foto: "fotos/dia03.jpg",
              texto: "Bueno amor, seguramente ni te acuerdes de cuando me diste esto, yo tampoco jaja, pero fue una tontería de las nuestras de \"si pierdes esto es porque no me amas\"… y aquí sigue conmigo, día sí y día también.\n\nEn principio era un pétalo… pero está un poco pocho 🌹\n\nTambién guardo esa pulsera del papagayo que me diste hace años ya…\n\nPara que veas que sí me acuerdo de ti de vez en cuando jijiji. Te amo ♥" },
    /* 4 */ { titulo: "Nuestra primera cita",
              texto: "Bueno nuestra primera cita si se puede ser cita fue haciéndote de psicólogo y aquí seguimos, siendo tu psicólogo jaja, na amor fuera bromas no cambiaría absolutamente nada de nuestra historia, y estaría gracioso dar la misma vuelta que dimos ese día llevándote por detrás del polideportivo y subiendo por el pabellón que a ti te daba miedo tanta oscuridad y te agarrabas a mi brazo, y yo sabiendo que así podía intentar robarte un besito jiji aunque te hiciste la dura y me costó un poquito eee, bueno amor ese día fue el comienzo de todo esto, te amo.",
              vale: { nombre: "Repetimos nuestra primera vuelta", detalle: "Por detrás del polideportivo y subiendo por el pabellón. Brazo incluido para la oscuridad y besito garantizado (esta vez sin hacerte la dura 😏)" } },
    /* 5 */ { titulo: "Reto de sábado",
              texto: "Hoy toca reto para los dos. Elige uno… y esta noche lo cumplimos juntos.",
              vale: { opciones: ["Cocinar un plato nuevo los dos juntos", "Aprender algo desde 0 los dos"], detalle: "Solo puedes elegir uno, piénsalo bien 😏" } },
    /* 6 */ { titulo: "¿Cuánto te acuerdas?",
              texto: "Hoy te toca pensar un poquito a ver si te acuerdas de estas cosillas de este año jijiji",
              // Quiz: "correcta" es la posición de la respuesta buena (0 = la primera, 1 = la segunda…)
              capsula: {
                preguntas: [
                  { p: "¿Cuándo fue el primer día que nos volvimos a ver?", opciones: ["7 de junio", "29 de mayo", "15 de junio", "16 de julio"], correcta: 0 },
                  { p: "¿Quiénes fueron a tu cumple?", opciones: ["Pablo, José y Vega", "Miniterre y María", "Guzmán y Pablo", "Mi perrita Luna y mi gato"], correcta: 2 },
                  { p: "¿Dónde fue nuestra primera fiesta juntos?", opciones: ["Toledo", "Consuegra", "Alcázar", "Turleque"], correcta: 2 },
                  { p: "¿Dónde es nuestro spot preferido para xingar jsjsjs?", opciones: ["Mi coche", "Mi BMW", "Mi automóvil de 4 ruedas con motor", "En la calle"], correcta: [0, 1, 2] },
                  { p: "¿Quién me llamó en mitad de nuestro viaje a Valencia?", opciones: ["Pablo borracho perdío", "David diciéndome una gilipollez", "Tu madre preguntándome qué tal", "Mi jefe de la piscina"], correcta: 3 }
                ]
              } },
    /* 7 */ { titulo: "10 cosas que me enamoran de ti",
              lista: [
                "Cuando me miras fijamente a los ojos",
                "Cuando me sonríes",
                "Cuando me tratas como un bebé",
                "Cuando me invitas a hacer cualquier cosa juntos",
                "Cuando me llamas solo para decirme te amo",
                "Cuando me petas a TikToks",
                "Cuando xingamos jiji",
                "Cuando me pasas fotos de tu carita sin pedírtelas",
                "Tu manía de sacarme la lengua me enamora",
                "Tu acento canario"
              ] },
    /* 8 */ { titulo: "Hoy es festivo, amor",
              texto: "Hoy no hay que madrugar, no hay prisas y no hay nada más importante que tú y yo.\n\nAsí que hoy el plan es el mejor de todos: tú, yo, una mantita y cero despertadores jiji. Tú eliges la peli… aunque ya sabemos los dos quién se va a dormir a los 20 minutos 😴♥",
              vale: { nombre: "Siesta abrazados + peli", detalle: "Sin despertador, sin móviles y sin soltarte. Mantita y algo rico para picar incluidos" } },
    /* 9 */ { titulo: "Mensaje en clave",
              clave: {
                pista: "¿Dónde fue nuestro PRIMER beso?",
                pista2: "Nuestro PRIMER BESO AMOR allá por 2021 o 2022 o algo así...",
                respuestas: ["soportales de la plaza", "banco de la plaza", "plaza"],
                contiene: ["plaza"],
                mensaje: "Jiji, menos mal que te acuerdas porque si no te acuchillo mi amor, todo con amor siempre sjjsj, te amoooooooooooo"
              } },
    /* 10 */ { titulo: "Mi foto favorita de ti", foto: "fotos/dia10.jpg",
               texto: "Esta es mi foto favorita tuya amor, ¿por qué? Porque veo en tu mirada todo lo que me has dicho alguna vez, y todo lo que sientes por mí. Esa mirada que me enamoró desde el primer día y hace que cada día me enamore un poquito más, todo eso lo veo cada vez que te veo, y por eso esta es mi foto favorita tuya." },
    /* 11 */ { titulo: "Un vale muy peligroso",
               texto: "Vale amor, esto solo te lo voy a dar una sola vez así que úsalo bien jsjs, tendrás la razón y yo me callaré la boca (menos cuando xingemos porque ahí siempre gano jijiji) ÚSALO BIEN y guárdalo para un día importante",
               vale: { nombre: "Fin de la discusión: tienes razón", detalle: "Un solo uso" } },
    /* 12 */ { titulo: "Monta el puzzle",
               texto: "Amor toma, para que te entretengas un poco y juegues con tu novio (te lo he puesto facilito jsjs)",
               puzzle: { foto: "fotos/dia12.jpg", n: 4, ratio: "3/4",
                         textoFinal: "¡Lo has conseguido, amor! Pieza a pieza, igual que nosotros ♥" } },
    /* 13 */ { titulo: "Carta de tu yo de hace 5 años", estilo: "carta", firma: "La Elena de 2021",
               texto: "Bueno ele, soy tu yo de hace 5 años (escrito por tu querido novio guapo y sexy). Seguramente ahora mismo tengo muchos miedos que la Elena de ahora no tiene, y muchas personas a mi lado que por suerte o por desgracia ya no están, pero seguro que ahora eres mucho más fuerte de lo que yo fui, y si estás leyendo esto es porque hemos pasado mucha mierda que solamente la Elena de hoy y la Elena de hace 5 años sepa, pero gracias a todo lo que pasamos seguimos aquí, cumpliendo sueños y avanzando hacia la vida que tanto deseamos haciendo felices a las personas que queremos y teniendo al lado a personas maravillosas. Aunque a mí para llegar al 2026 todavía me queden 5 años seguro que soy muchísimo más fuerte, y aunque todavía no sé las vueltas que me va a dar la vida (seguro que son muchas) seguiremos adelante ele, porque así somos, fuertes y luchando por todo lo que queremos, porque a cabezota no nos gana nadie. Sigue dando todo de corazón, que yo lo seguiré haciendo por ti, para luchar y llegar a 2026 igual de fuerte que lo has llegado tú, gracias por nunca haber dejado de confiar en ti y que sepas que haremos feliz a mucha gente aunque yo todavía no lo sé jaja. Gracias por seguir siendo como esa niña canaria fue, gracias ele." },
    /* 14 */ { titulo: "Un mensaje de tus peludos", foto: "fotos/dia14.jpg", firma: "Charlie y Bimba 🐾",
               texto: "Miau… guau… ejem, hola mamá. Hoy te escribimos nosotros, que tu novio nos ha dejado el móvil un ratito 🐾\n\nQueríamos decirte que te queremos muchísimo. Que aunque a veces nos agarres de las patas para hacerte fotos (sí, lo hemos visto en esta foto), eres la mejor mamá del mundo.\n\nGracias por los mimos, por la comida, por dejarnos dormir contigo y por querernos tanto. Nosotros te queremos igual… o más 😼♥" },
    /* 15 */ { titulo: "Un plan de relax para los dos",
               texto: "Amor, entre tantas cosas a veces se nos olvida parar un poquito. Así que hoy te toca elegir un plan solo para desconectar, tú y yo, sin prisas y sin nada más en la cabeza 💆‍♀️🌿",
               vale: { opciones: ["Una sesión de spa para los dos", "Una escapada de relax a algún monte cuando haga buen tiempo"], detalle: "Elige uno… y yo me encargo de todo lo demás ♥" } },
    /* 16 */ { titulo: "Buenos días, mi amor ☀️", audio: "audios/dia16.mp3", audioTitulo: "Dale al play",
               texto: "Para esas mañanas que cuestan un poquito más… guárdate este audio y escúchalo siempre que lo necesites ♥" },
    /* 17 */ { titulo: "Para esa niña", fotos: ["fotos/dia17a.jpg", "fotos/dia17b.jpg"],
               texto: "Ella estaría muy orgullosa de ver dónde has llegado amor, sigue así, trabaja duro y ya verás cómo todo nos va a ir bien amor" },
    /* 18 */ { titulo: "Esta noche cenamos fuera… de casa no, en casa 🕯️",
               texto: "Amor, hoy viernes tienes reserva en el restaurante más exclusivo de la zona. Solo hay una mesa, solo hay un cocinero y solo hay una clienta VIP: tú.",
               menu: {
                 restaurante: "Restaurante CastellanoManchego ft. Canarias",
                 lema: "Cocina de autor (el autor soy yo)",
                 platos: [
                   { tipo: "Entrante", nombre: "Sorpresa del chef", nota: "Con un toque manchego y mucho cariño" },
                   { tipo: "Principal", nombre: "Plato secreto de la casa", nota: "Ni Canarias ni La Mancha lo han visto venir" },
                   { tipo: "Postre", nombre: "Sorpresa del chef", nota: "Que es el propio chef, servido con besitos" },
                   { tipo: "Bebida", nombre: "Lo que la señora desee", nota: "Mojo no incluido… o sí" }
                 ],
                 pie: "Velas, música y servicio de mesa incluidos · Propina en besos"
               },
               vale: { nombre: "Cena con velas cocinada por mí", detalle: "Tú solo tienes que sentarte y dejarte mimar" } },
    /* 19 */ { titulo: "Adivina, adivinanza",
               texto: "Si la aciertas, mañana te espera una sorpresa… si no, no hay sorpresa jiji 🤫",
               clave: {
                 pista: "Vivo en tu bolsillo y duermo a tu lado, te despierto por la mañana y te robo horas sin que te des cuenta, por mí te llegan mil TikToks de tu novio… Mañana me vas a dejar en un cajón. ¿Quién soy?",
                 pista2: "Lo estás usando ahora mismo para leer esto 😏",
                 respuestas: ["movil", "el movil", "telefono", "el telefono", "smartphone", "iphone"],
                 contiene: ["movil", "telefono"],
                 mensaje: "🔓 ¡Correcto! Has desbloqueado la sorpresa de mañana… pero tendrás que esperar a mañana para verla 😏"
               } },
    /* 20 */ { titulo: "Hoy desconectamos", requiere: 19,
               texto: "Ayer lo adivinaste: hoy ese móvil se queda en un cajón. Nada de notificaciones, nada de TikToks, nada de nada… solo tú y yo, todo el día ♥",
               vale: { nombre: "Un día entero sin móviles, solo nosotros", detalle: "Los móviles al cajón y el día entero para los dos" } },
    /* 21 */ { titulo: "Una carta para la Elena del futuro",
               sellada: {
                 abre: "2027-12-21T00:00:00",
                 textoAntes: "Esta carta no es para ti… bueno, sí, pero para la tú de dentro de un año. Paciencia, amor 🤫",
                 tituloAbierta: "Ha pasado un año…",
                 firma: "Tu novio, diciembre de 2026",
                 carta: "Bueno amor, ha pasado un año, UN AÑO, desde que te hice este adviento tan guay y tan chulo (me ayudé un poquito de alguna IA pero bueno, ingeniero en proceso que cuando leas esto espero estar cerca de recoger mi título jaja) y miras la vista atrás y mira amor, todo los momentos que hemos vivido, lo que hemos viajado (espero que mucho) y lo bien que te ha ido en tu nuevo trabajo en Málaga (ojalá y te hayan ascendido y todo) y aquí seguimos los dos juntitos, donde empezamos y como nos va e jsjsj, quién lo diría amor, espero que lleguemos a estas fechas más fuertes que las de este 2026 porque hemos tenido algún sube y baja pero sé que esto es para siempre y una prueba de ello es que aquí estás leyendo esto sjjs, te amo como el primer día y espero que sean muchos años y muchas navidades más las que pasemos juntos amor, te amo y te amaré siempre."
               } },
    /* 22 */ { titulo: "Nuestra canción 🌋", youtube: "2NtjjLkwlsg",
               texto: "Esa canción que te recuerda allí de donde vienes, y que cada vez que la escucho me hace formar parte de un pedacito de ti muy especial" },
    /* 23 */ { titulo: "Tu última pista 🔍", foto: "fotos/dia23.jpg",
               texto: "Mañana es el gran día… y hay algo escondido en este pueblo esperándote. Mira bien esta foto, porque es tu única pista. Busca por todo el pueblo, amor… a lo mejor tienes que mirar hacia arriba 😏" },
    /* 24 */ { titulo: "Feliz Nochebuena, mi amor", final: true, estilo: "carta",
               firma: "Tu novio, que te ama ♥",
               pd: "P.D.: ya sabes dónde buscar… 🌙",
               texto: "Bueno mi vida, qué te voy a decir a estas alturas que no sepas, que hoy tienes que estar volando ya en tu nuevo trabajo tan guapa como siempre, te amo como no pensé que se podía amar a nadie, espero que te haya gustado este adviento que lo he hecho con todo el cariño del mundo, y aunque parezca una chorrada tiene trabajo detrás, pero vamos, me tiraría toda la vida haciéndote cositas de estas solo para alegrarte cada día al despertarte y verte sonreír. Te amo con el alma mi amor, te amo. Espero que estas navidades no sean tan malas como dices, ya verás cómo todo va mejor de lo que los dos nos pensamos y que sobre todo, a pesar de la distancia, las vamos a pasar más juntos de lo que piensas, aunque sea con una videollamada o llamándote y escuchando tu voz que me enamoraaaaa. Te amo mi vida, feliz Navidad" }
  ]
};
