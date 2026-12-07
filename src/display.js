import { getdata } from "./api/plants.js";
import { setcatogory,Quantité,Valeurtotale,Stockcritique } from "./dashbord/dashbord.js";

let data;
try {
    data = await getdata();

} catch (error) {
    alert("Impossible de charger les plantes.");

}
export function geetdata() {
    return data.plants ;
    
}
export function display() {
    const template = document.getElementById("plant-template");
    const container = document.getElementById("plants-container");
    container.replaceChildren()

    data.plants.forEach(element => {
        const card = template.content.cloneNode(true);

        card.querySelector(".plant-name").textContent = element.name;

        card.querySelector(".scientific-name").textContent = element.scientificName;

        card.querySelector(".plant-category").textContent = element.category;

        card.querySelector(".plant-exposure").textContent = element.exposition;

        card.querySelector(".plant-watering").textContent = element.watering;

        card.querySelector(".plant-quantity").textContent = element.quantity;
        if (element.quantity >= 1 && element.quantity <= 5) {
            card.querySelector(".plant-details").children[2].style.backgroundColor = "red";
        }
        if (element.quantity == 0) {
            card.querySelector(".plant-quantity").textContent = "Rupture de stock";
            card.querySelector(".plant-details").children[2].style.backgroundColor = "red";


            card.querySelector(".plant-details").children[2].style.backgroundColor = "red";
        }

        card.querySelector(".plant-price").textContent = element.price;

        card.querySelector(".plant-image").src = element.image;

        card.querySelector(".plant-image").alt = element.name;

        card.querySelector(".plant-card").dataset.id = element.id;
        container.appendChild(card);

    });

setcatogory(data.plants)
Quantité(data.plants)
Valeurtotale(data.plants)
Stockcritique(data.plants)




}

function displaydatafilter(daata) {
    const template = document.getElementById("plant-template");
    const container = document.getElementById("plants-container");
    container.replaceChildren()
    if (daata.length == 0) {
        const p = document.createElement("p")
        p.textContent = "Ce produit n'est pas disponible";
        p.style.color = "red"
        p.style.fontSize = "20px"
        p.style.width = "300px"
        container.appendChild(p)
    }
    daata.forEach(element => {
        const card = template.content.cloneNode(true);


        card.querySelector(".plant-name").textContent = element.name;

        card.querySelector(".scientific-name").textContent = element.scientificName;

        card.querySelector(".plant-category").textContent = element.category;

        card.querySelector(".plant-exposure").textContent = element.exposition;

        card.querySelector(".plant-watering").textContent = element.watering;

        card.querySelector(".plant-quantity").textContent = element.quantity;
        if (element.quantity >= 1 && element.quantity <= 5) {
            card.querySelector(".plant-details").children[2].style.backgroundColor = "red";
        }
        if (element.quantity == 0) {
            card.querySelector(".plant-quantity").textContent = "Rupture de stock";
            card.querySelector(".plant-details").children[2].style.backgroundColor = "red";


            card.querySelector(".plant-details").children[2].style.backgroundColor = "red";
        }

        card.querySelector(".plant-price").textContent = element.price;

        card.querySelector(".plant-image").src = element.image;

        card.querySelector(".plant-image").alt = element.name;

        card.querySelector(".plant-card").dataset.id = element.id;
        container.appendChild(card);

    });





}
export function serchefilter(inputUser, selectuser) {
    const datafilter = data.plants.filter((d) => {
        return (
            d.name.toLowerCase().includes(inputUser.toLowerCase().trim()) &&
            (d.category === selectuser || selectuser === "")
        );
    });

    displaydatafilter(datafilter);
}

export function categoryfilter(inputUser, selectuser) {
    const datafilter = data.plants.filter((d) => {
        return (
            (d.category === selectuser || selectuser === "") &&
            d.name.toLowerCase().includes(inputUser.toLowerCase().trim())
        );
    });

    displaydatafilter(datafilter);
}
 export function filterpar2(selectuser) {
    let rusult ;
    if (selectuser=="name-asc") {
      rusult=   [...data.plants].sort((a,b)=>a.name.localeCompare(b.name))
      displaydatafilter(rusult)
    }else if (selectuser=="name-desc") {
      rusult=   [...data.plants].sort((a,b)=>b.name.localeCompare(a.name))
      displaydatafilter(rusult)
    }else if (selectuser=="price-asc") {
      rusult=  [...data.plants].sort((a,b)=>a.price - b.price )
      displaydatafilter(rusult)
    }else if (selectuser=="price-desc") {
      rusult=  [...data.plants].sort((a,b)=>b.price - a.price )
      displaydatafilter(rusult)
    } else if (selectuser === "quantity") {
    rusult = [...data.plants].sort((a, b) => a.quantity - b.quantity);
    displaydatafilter(rusult);
} else if (selectuser === "quantity-desc") {
    rusult = [...data.plants].sort((a, b) => b.quantity - a.quantity);
    displaydatafilter(rusult);
}else{
    displaydatafilter(data.plants)
}

}
export function applyFilters(inputUser, selectuser,selectuser2) {
 const filterdta= data.plants.filter((d)=>{
     return (d.name.toLowerCase().includes(inputUser.toLowerCase().trim())&&(d.category==selectuser || selectuser =="" ))

 })
     if (selectuser2=="name-asc") {
      filterdta.sort((a,b)=>a.name.localeCompare(b.name))
    }else if (selectuser2=="name-desc") {
   filterdta.sort((a,b)=>b.name.localeCompare(a.name))
    }else if (selectuser2=="price-asc") {
     filterdta.sort((a,b)=>a.price - b.price )
    }else if (selectuser2=="price-desc") {
      filterdta.sort((a,b)=>b.price - a.price )
    } else if (selectuser2 === "quantity") {
   filterdta.sort((a, b) => a.quantity - b.quantity);
} else if (selectuser2 === "quantity-desc") {
    filterdta.sort((a, b) => b.quantity - a.quantity);
 
}
    displaydatafilter(filterdta)

    

}

