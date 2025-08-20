let botaoMudatema = document.getElementById("darkMode");


botaoMudatema.addEventListener("click", () => {
  let logo = document.getElementById('logo')
  document.body.classList.toggle("modoEscuro");
  document.body.classList.toggle("modoClaro");
  if (document.body.classList.contains("modoEscuro")) {
    logo.src ='./public/images/Group 27.png';
  } else {
    logo.src='./public/images/logo.png';
  }
});
