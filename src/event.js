import { serchefilter } from "./display.js";
import { categoryfilter } from "./display.js";
import { filterpar2 } from "./display.js";

const filterselcet=document.getElementById("category-filter")
    const serche = document.getElementById("search-input")
    const sortfilter= document.getElementById("sort-filter")

export function eventserche() {
    serche.addEventListener("input",(e)=>{
        e.preventDefault()
        serchefilter(serche.value,filterselcet.value)
    })

    
}
export function eventselcet() {
    filterselcet.addEventListener("change",(e)=>{
        e.preventDefault()
        categoryfilter(serche.value,filterselcet.value)
    })

    
}
export function eventselct2() {
sortfilter.addEventListener("change",(e)=>{
    e.preventDefault()
    filterpar2(sortfilter.value)

})
    
}