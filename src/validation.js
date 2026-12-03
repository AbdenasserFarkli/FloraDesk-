import { geetdata } from "./display.js";
const data = geetdata();
const formSection = document.getElementById("form-section");


const nameRegex = /^(?=.{3,40}$)[a-zA-Z]+(?: [a-zA-Z]+)*$/;

export function validname() {
    const name = formSection.querySelector("#plant-name");
    const error = formSection.querySelector("#name-error");

    const repeatname= data.some((lop)=>lop.name===name.value.trim())
    const isValid = nameRegex.test(name.value.trim()) && (!repeatname);


    if (isValid) {
        
        error.textContent = "Ce nom est valide.";
        
        error.style.color = "green";
    } else {
        if (repeatname) {
                        error.textContent = "Ce nom existe déjà.";

            
        }else{

            error.textContent = "Ce nom est invalide.";
        }
        error.style.color = "red";
    }

    return isValid;
}

export function validScientifique() {
    const name = formSection.querySelector("#scientific-name");
    const error = formSection.querySelector("#scientific-error");

    const isValid = name.value.trim() === "" ||
                    nameRegex.test(name.value.trim()) ;

    if (isValid) {
        error.textContent = name.value.trim() === ""? "": "Ce nom scientifique est valide.";

        error.style.color = "green";
    } else {
        error.textContent = "Ce nom scientifique est invalide.";
        error.style.color = "red";
    }

    return isValid;
}

export function validQuantité() {
    const quantity = formSection.querySelector("#plant-quantity");
    const error = formSection.querySelector("#quantity-error");

    const value = Number(quantity.value);

    const isValid = quantity.value.trim() !== "" && Number.isInteger(value) && value >= 0 && value <= 10000;

    if (isValid) {
        error.textContent = "Cette quantité est valide.";
        error.style.color = "green";
    } else {
        error.textContent = "Cette quantité est invalide.";
        error.style.color = "red";
    }

    return isValid;
}

export function validPrix() {
    const prix = formSection.querySelector("#plant-price");
    const error = formSection.querySelector("#price-error");

    const value = Number(prix.value);

    const isValid = prix.value.trim() !== "" &&value > 0;

    if (isValid) {
        error.textContent = "Ce prix est valide.";
        error.style.color = "green";
    } else {
        error.textContent = "Ce prix est invalide.";
        error.style.color = "red";
    }

    return isValid;
}

export function valaderinput(input) {
    const regex = /^[\p{L}\p{M}][\p{L}\p{M} '-]{1,79}$/u;
   return  regex.test(input.trim())
    
}