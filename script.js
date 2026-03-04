let lightTheme = true;
document.body.style.background = "Yellow"; //changed background-color overriding the stylesheet background color. this is a change to the DOM and this line does not store this change in a variable.
console.log(document.body.style.background);
window.onclick = function message() {
  console.log(lightTheme.valueOf(lightTheme));
  if (lightTheme) {
    console.log("Light mode is on");
  } else {
    console.log("Dark mode is on");
  }
};
