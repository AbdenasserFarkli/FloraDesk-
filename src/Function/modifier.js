import { geetdata } from "../display.js";
import { eventforminput, eventsubmet } from "../event.js";
const formSection = document.getElementById("form-section");
const cards = document.querySelector(".plant-card")
const container = document.getElementById("plants-container");
    const data = geetdata()

export  function infotargetcart(idcart) {

    const cart = data.find((e) => e.id == idcart)
    formSection.querySelector("#plant-name").value = cart.name
    formSection.querySelector("#scientific-name").value = cart.scientificName
    formSection.querySelector("#plant-category").value = cart.category
    formSection.querySelector("#plant-exposure").value = cart.exposition
    formSection.querySelector("#plant-watering").value = cart.watering
    formSection.querySelector("#plant-quantity").value = cart.quantity
    formSection.querySelector("#plant-price").value = cart.price
    formSection.querySelector("#plant-image").value = cart.image





}

export function modifier(id) {
    const cart = data.find((e) => e.id == id)
cart.name = formSection.querySelector("#plant-name").value;
cart.scientificName = formSection.querySelector("#scientific-name").value;
cart.category = formSection.querySelector("#plant-category").value;
cart.exposition = formSection.querySelector("#plant-exposure").value;
cart.watering = formSection.querySelector("#plant-watering").value;
cart.quantity = Number(formSection.querySelector("#plant-quantity").value);
cart.price = Number(formSection.querySelector("#plant-price").value);
cart.image = formSection.querySelector("#plant-image").value;
    
}