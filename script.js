// Problem Statement: Make a webpage where the user selects a background color from a dropdown menu. When they select a color, the background should change and the chosen color should be saved in sessionStorage. On refresh, the background should stay the same until the tab/browser is closed.

 window.onload = () => {
  let listedColor = sessionStorage.getItem("bgColor");
  if (listedColor) {
    document.body.style.backgroundColor = listedColor;
    document.getElementById("colorSelector").value = listedColor;
  }}


const colorChanger=() =>  {let color = document.getElementById("colorSelector").value;
  if (color) {
    document.body.style.backgroundColor = color;
    sessionStorage.setItem("bgColor", color);
  }
};
