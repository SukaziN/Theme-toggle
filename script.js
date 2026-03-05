document.body.style.background = "Yellow"; //changed background-color overriding the stylesheet background color. this is a change to the DOM and this line does not store this change in a variable.
console.log(document.body.style.background);
window.onclick = function message() {
  let lightTheme = true;
  console.log(lightTheme.valueOf(lightTheme));
  if (lightTheme) {
    console.log("Light mode is on");
    document.body.style.background = "Navy";
    document.body.style.color = "White"; //if statement works as intended
  } else {
    lightTheme = false; //boolean updated but theme still doesn't change back to default...Fix it!
    console.log("Dark mode is on");
    document.body.style.background = "yellow";
    document.body.style.color = "black"; //doesn't change back after it goes dark... because the boolean still evaluates to true so remember to update the boolean in this block of code
  }
};
