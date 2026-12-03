import { serchefilter } from "./display.js";
import { categoryfilter } from "./display.js";
import { filterpar2 } from "./display.js";
import { validname, validScientifique, validQuantité, validPrix } from "./validation.js";
import { infotargetcart, modifier } from "./Function/modifier.js";
import { display, geetdata } from "./display.js";
import { addplantse } from "./Function/ajoter.js";
let  data = geetdata()

const formSection = document.getElementById("form-section");


const filterselcet = document.getElementById("category-filter")
const serche = document.getElementById("search-input")
const sortfilter = document.getElementById("sort-filter")
const container = document.getElementById("plants-container");


export function eventserche() {
    serche.addEventListener("input", (e) => {
        e.preventDefault()
        serchefilter(serche.value, filterselcet.value)
    })


}
export function eventselcet() {
    filterselcet.addEventListener("change", (e) => {
        e.preventDefault()
        categoryfilter(serche.value, filterselcet.value)
    })


}
export function eventselct2() {
    sortfilter.addEventListener("change", (e) => {
        e.preventDefault()
        filterpar2(sortfilter.value)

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
    let _name = validname()
    let inputname = formSection.querySelector("#plant-name")
    arr.push({ _name, inputname })
    _name = validScientifique()
    inputname = formSection.querySelector("#scientific-name");
    arr.push({ _name, inputname })
    _name = validQuantité()
    inputname = formSection.querySelector("#plant-quantity");
    arr.push({ _name, inputname })

    inputname = formSection.querySelector("#plant-price");
    _name = validPrix()
    arr.push({ _name, inputname })
    const isallvalid = arr.every(lop => lop._name == true)
    if (!isallvalid) {
        const whonotvalid = arr.find(who => who._name == false)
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
                console.log("ID:", cardID);
                console.log("Index:", Index);
                data.splice(Index, 1)

                display()


            }





        }





    })

}

export function canel() {
    document.getElementById("cancel-btn").addEventListener("click",()=>{
                    formSection.hidden = true;


    })
    
}