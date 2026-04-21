// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
 { text: "Eres mi mejor aventura ✨ 💖", time: 10 },
  { text: "Contigo todo es magia 🌙 💖", time: 15 },
  { text: "Mi refugio favorito eres tú 🏡 💖", time: 20 },
  { text: "Tu sonrisa ilumina mi vida 🌟 💖", time: 25 },
  { text: "Eres mi canción infinita 🎶 💖", time: 30 },
  { text: "Mi destino eres tú 💫 💖", time: 35 },
  { text: "Nuestro amor será eterno 🔥 💖", time: 40 },
  { text: "A tu lado, soy feliz 💖", time: 45 },
  { text: "Te amo cada día más 💖", time: 50 },
  { text: "Tu amor es mi inspiración 🎨 💖", time: 55 },
  { text: "Eres mi hogar y mi aventura 🗺️ 💖", time: 60 },
  { text: "Contigo el tiempo se detiene ⏰ 💖", time: 65 },
  { text: "Eres mi susurro favorito. 🤫", time: 70 },
  { text: "Tu mirada me atrapa sin aviso. 💥", time: 75 },
  { text: "Sigues pasando por mi mente, como sigilo en la noche. 🌙", time: 80 },
  { text: "Me pierdo en tus silencios. ✨", time: 85 },
  { text: "Siempre sabes cuándo aparecer. ⏰", time: 90 },
  { text: "Tienes el misterio que quiero descubrir. 🕵️‍♂️", time: 95 },
  { text: "Me hipnotiza tu forma de estar. 😵‍💫", time: 100 },
  { text: "Me gusta cómo me cambias el día. 🌈", time: 105 },
  { text: "Contigo lo inesperado es mejor. 🎉", time: 110 },
  { text: "Siento paz cuando estás cerca. 🕊️", time: 115 },
  { text: "Tienes un encanto que no explico. 🪄", time: 120 },
  { text: "Me atrae tu mundo en calma. 🧘‍♀️", time: 125 },
  { text: "Eres mi curiosidad favorita. 🤔", time: 130 },
  { text: "Contigo todo tiene un matiz distinto. 🎨", time: 135 },
  { text: "Hay algo en ti que no dejo de buscar. 🔍", time: 140 },
  { text: "Me haces sonreír sin decir nada. 😊", time: 145 },
  { text: "Me gusta la forma en que me miras. 🥰", time: 150 },
  { text: "Eres fuego callado. 🔥", time: 155 },
  { text: "Tu presencia lo vuelve todo más claro. 💡", time: 160 },
  { text: "A tu lado me siento en casa. 🏡", time: 165 },
  { text: "Tienes formas y secretos que adoro. 🤫", time: 170 },
  { text: "Me provocas querer saber más. 🧠", time: 175 },
  { text: "Eres mi complicidad en risa y silencio. 🤫😂", time: 180 },
  { text: "Me inspiras sin querer. 💡", time: 185 },
  { text: "Con tu calma me enseñas a respirar. 🌬️", time: 190 },
  { text: "Eres el detalle que quiero recordar. 🎁", time: 195 },
  { text: "Contigo las noches se vuelven historias. 🌌", time: 200 },
  { text: "Me encanta cuando apareces inesperado. 😲", time: 205 },
  { text: "Tu voz queda en mi cabeza todo el día. 🗣️", time: 210 },
  { text: "Eres mi aventura con sigilo. 🚶‍♀️", time: 215 },
  { text: "No eres perfecto, pero sí perfecto para mí. 💖", time: 220 },
  { text: "Me atrapa tu manera de ser. 🕸️", time: 225 },
  { text: "A veces bastan tus ojos para entenderme. 👀", time: 230 },
  { text: "Me sorprendes y me encanta. 🤩", time: 235 },
  { text: "Eres un secreto que disfruto compartir. 🤐", time: 240 },
  { text: "Me guías sin empujar. 🧭", time: 245 },
  { text: "Contigo aprendí a disfrutar lo pequeño. 🍃", time: 250 },
  { text: "Tienes la calma de quien decide bien. 🙏", time: 255 },
  { text: "Me haces querer planear locuras contigo. 🤪", time: 260 },
  { text: "Eres un eco que siempre vuelvo a buscar. 🗣️", time: 265 },
  { text: "Me vuelves cauteloso y atrevido a la vez. 🎭", time: 270 },
  { text: "Hay ternura en tu silencio. ❤️", time: 275 },
  { text: "Me gusta cómo te vuelves presente. 🎁", time: 280 },
  { text: "Eres la buena parte de mis días extraños. 😇", time: 285 },
  { text: "Siempre hay algo nuevo que me atrae de ti. 🔮", time: 290 },
  { text: "Me quedo con tus detalles, no con tus palabras. ✨", time: 295 },
  { text: "Tu forma de mirar guarda promesas. 💍", time: 300 },
  { text: "Eres esa mezcla de peligro y consuelo que me encanta. 😈😇", time: 305 }

  // ... y así con todo el resto

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);
const btnReturn = document.getElementById("btnReturn");
const warpSound = document.getElementById("warpSound");

btnReturn.addEventListener("click", (event) => {
  event.preventDefault(); // evita que cambie de página de inmediato
  warpSound.currentTime = 0;
  warpSound.volume = 0.4;
  warpSound.play();

  // ✨ animación de brillo y salto galáctico
  btnReturn.style.boxShadow = "0 0 40px #fff, 0 0 80px #ff00ff";
  btnReturn.style.transform = "scale(1.3)";
  btnReturn.style.transition = "all 0.4s ease";

  // después del sonido, regresa a la página principal
  setTimeout(() => {
    window.location.href = btnReturn.href;
  }, 800); // 0.8 segundos para que suene antes de cambiar
});