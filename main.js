import { display } from "./src/display.js";
import { eventserche,eventselcet,eventselct2,eventmodifier,eventsubmet,eventforminput,eventromeve,addplants,canel } from "./src/event.js";
import { validinputmeto,getdat } from "./src/meteo/event.js";
display()
eventserche()
eventselcet()
eventselct2()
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

