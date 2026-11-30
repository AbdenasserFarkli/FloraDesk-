import { getdata } from "./api/plants.js";

const data = await getdata();
export  function display() {
    const template = document.getElementById("plant-template");
    const container = document.getElementById("plants-container");
    data.plants.forEach(element => {
            const card = template.content.cloneNode(true);


card.querySelector(".plant-name").textContent = element.name;

card.querySelector(".scientific-name").textContent = element.scientificName;

card.querySelector(".plant-category").textContent = element.category;

card.querySelector(".plant-exposure").textContent = element.exposition;

card.querySelector(".plant-watering").textContent = element.watering;

card.querySelector(".plant-quantity").textContent = element.quantity;

card.querySelector(".plant-price").textContent = element.price;

card.querySelector(".plant-image").src = element.image;

card.querySelector(".plant-image").alt = element.name; 

card.querySelector(".plant-card").dataset.id = element.id;
container.appendChild(card);
        
    });




    
}






































































































