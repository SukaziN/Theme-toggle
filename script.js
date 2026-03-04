let toggleTheme = document.getElementsByTagName("body");
let lightTheme = true;

window.onclick = function message() {
  console.log(lightTheme.valueOf(lightTheme));
  if (lightTheme) {
    console.log("Light mode is on");
  } else {
    console.log("Dark mode is on");
  }
};
