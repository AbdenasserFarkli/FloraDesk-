import { serchefilter } from "./display.js";
import { categoryfilter } from "./display.js";
import { filterpar2 } from "./display.js";
import { applyFilters } from "./display.js";

import { validname, validScientifique, validQuantité, validPrix } from "./validation.js";
import { infotargetcart, modifier } from "./Function/modifier.js";
import { display, geetdata } from "./display.js";
import { addplantse } from "./Function/ajoter.js";
let data = geetdata()

const formSection = document.getElementById("form-section");


const filterselcet = document.getElementById("category-filter")
const serche = document.getElementById("search-input")
const sortfilter = document.getElementById("sort-filter")
const container = document.getElementById("plants-container");




export function filterbyeventinput() {
    document.querySelector(".controls").addEventListener("input", (e) => {
        e.preventDefault()
        applyFilters(serche.value, filterselcet.value, sortfilter.value)


    })

}
export function filterbyeventbyselect() {
    document.querySelector(".controls").addEventListener("change", (e) => {
        e.preventDefault()
        applyFilters(serche.value, filterselcet.value, sortfilter.value)


    })

}

export function eventforminput() {
    formSection.addEventListener("input", () => {
        validname()
        validScientifique()
        validQuantité()
        validPrix()


    })


}
function checkisvalid() {
    let isvalid;

    const arr = []
    let validinput = validname()
    let inputname = formSection.querySelector("#plant-name")
    arr.push({ validinput, inputname })
    validinput = validScientifique()
    inputname = formSection.querySelector("#scientific-name");
    arr.push({ validinput, inputname })
    validinput = validQuantité()
    inputname = formSection.querySelector("#plant-quantity");
    arr.push({ validinput, inputname })

    inputname = formSection.querySelector("#plant-price");
    validinput = validPrix()
    arr.push({ validinput, inputname })
    const isallvalid = arr.every(lop => lop.validinput == true)
    if (!isallvalid) {
        const whonotvalid = arr.find(who => who.validinput == false)
        whonotvalid.inputname.focus()
        isvalid = false
    } else {
        isvalid = true
    }
    return isvalid
}
let mode;
let idorgine;
export function eventmodifier() {
    container.addEventListener("click", (e) => {
        e.preventDefault()
        const targetClick = e.target.closest(".edit-btn")
        if (targetClick !== null) {
            mode = "edit";
            const cart = targetClick.closest(".plant-card")
            document.getElementById("form-title").textContent = " modifier une plante"
            formSection.hidden = false

            infotargetcart(cart.dataset.id)
            idorgine = cart.dataset.id



        }





    })

}
const addbutton = document.getElementById("add-plant-btn")

export function addplants() {
    addbutton.addEventListener("click", () => {

        formSection.hidden = false
        document.getElementById("form-title").textContent = " modifier une plante"


        mode = "add"
        formSection.querySelector("#plant-name").value = ""
        formSection.querySelector("#scientific-name").value = ""
        formSection.querySelector("#plant-category").value = ""
        formSection.querySelector("#plant-exposure").value = ""
        formSection.querySelector("#plant-watering").value = ""
        formSection.querySelector("#plant-quantity").value = ""
        formSection.querySelector("#plant-price").value = ""
        formSection.querySelector("#plant-image").value = ""



    })
}
export function eventsubmet() {

    formSection.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!checkisvalid()) {
            return

        }
        if (mode === "edit") {
            modifier(idorgine)
            display()
            formSection.hidden = true;
        } else if (mode === "add") {
            addplantse(data)
            display()
            formSection.hidden = true;


        }







    })
}

export function eventromeve() {

    container.addEventListener("click", (e) => {

        const targetClick = e.target.closest(".delete-btn")
        if (targetClick !== null) {
            const cart = targetClick.closest(".plant-card")
            const conf = confirm("Voulez-vous vraiment supprimer cette plante ?");

            if (conf) {

                const cardID = cart.dataset.id
                const Index = data.findIndex((e) => e.id == cardID)
                if (Index === -1) {
                    return
                }
                data.splice(Index, 1)

                display()


            }





        }





    })

}

export function canel() {
    document.getElementById("cancel-btn").addEventListener("click", () => {
        formSection.hidden = true;


    })

}