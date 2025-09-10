let mainTitle = document.getElementById("main-title");
console.log(mainTitle);
//contenido mainTitle
console.log(mainTitle.innerText);
//actualilzar dinamicamente
mainTitle.innerText = "Otro Titulo";
mainTitle.style.backgroundColor = "red";
console.log(mainTitle.innerText);

let mainTexts = document.getElementsByClassName("main-title");
console.log(mainTexts);
console.log(mainTexts[0].innerText);
mainTexts[0].innerText = "Parrafo actualizado";
//getElementsByTagName("nombre")-obtiene elementos con etiqueta nombre
let subtitles = document.getElementsByTagName("h2");
console.log(subtitles);
console.log(subtitles[0].innerText);
console.log(subtitles[1].innerText);
console.log(subtitles[2].innerText);

let queryMainTitle = document.querySelector("#main-title");
console.log(queryMainTitle);
let queryMainTexts = document.querySelectorAll(".main-title");
console.log(queryMainTexts);

document.getElementById("main-button").addEventListener("click", function () {
  console.log("Boton clickeado");

  document.body.style.backgroundColor = "sky-blue";
});
