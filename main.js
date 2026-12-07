import { display } from "./src/display.js";
import { eventmodifier,eventsubmet,eventforminput,eventromeve,addplants,canel,filterbyeventbyselect,filterbyeventinput } from "./src/event.js";
import { validinputmeto,getdat } from "./src/meteo/event.js";

display()
filterbyeventbyselect()
filterbyeventinput()
eventforminput()
eventmodifier()
eventsubmet()
eventromeve()
addplants()
canel()


const btn =document.getElementById("weather-search-btn")
btn.disabled=true

btn.style.backgroundColor ="gray"
validinputmeto()
getdat()

