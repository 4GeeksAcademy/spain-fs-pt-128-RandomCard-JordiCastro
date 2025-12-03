import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //Cambio de carta actualizando la página
  changeCard()

  //Automatización del boton
  const btn = document.getElementById("button");
  btn.addEventListener("click", changeCard);

  //Automatización por tiempo (10s)
  setInterval(changeCard, 10000)

  //Cambio de ancho y alto por inputs
  let card = document.getElementById("card")
  let cardWidth = document.getElementById("cardWidth")
  let cardHeight = document.getElementById("cardHeight")

  cardWidth.addEventListener("change", function () {
    card.style.width = cardWidth.value.toString() + "px"
  })

  cardHeight.addEventListener("change", function () {
    card.style.height = cardHeight.value.toString() + "px"
  })

};

//Funciones número aleatorio
const randomNumber = () => { return Math.floor(Math.random() * 13) }
const randomIcon = () => { return Math.floor(Math.random() * 4) }

//Función cambio de carta
function changeCard() {
  const cardNumber = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const cardIcon = ["♠", "♣", "♥", "♦"];

  let number = document.getElementById("cardNumber");
  let icon = document.getElementsByClassName("icon");

  //Asignación del número de la carta
  number.innerHTML = cardNumber[randomNumber()];

  //Asignación del icono
  let iconAsignation = cardIcon[randomIcon()]
  icon[0].innerHTML = iconAsignation;
  icon[1].innerHTML = iconAsignation;

  //Asignación del color
  if (iconAsignation === "♠" || iconAsignation === "♣") {
    number.style.color = "black";
    icon[0].style.color = "black";
    icon[1].style.color = "black";
  } else {
    number.style.color = "red";
    icon[0].style.color = "red";
    icon[1].style.color = "red";
  }
}