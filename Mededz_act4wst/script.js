function toggleDarkmode() {
  const body = document.body;
    const title = document.getElementById("title");
  body.classList.toggle("ptag");

  if (body.classList.contains("ptag")) {
    ptag.textContent = "PASKO NA!"; 
     title.textContent = "CHAAN!!!!!";

  } else {
     title.textContent = "JOSE MARI";
    ptag.textContent = "HERE WE GO!";  
  }
}
