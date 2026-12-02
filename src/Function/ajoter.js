const formSection = document.getElementById("form-section");

export function addplantse(data) {

    const Newplants = {
        id:crypto.randomUUID(),
        

        name : formSection.querySelector("#plant-name").value,
        scientificName : formSection.querySelector("#scientific-name").value,
        category  :formSection.querySelector("#plant-category").value,
        exposition : formSection.querySelector("#plant-exposure").value,
        watering : formSection.querySelector("#plant-watering").value,
       quantity : Number(formSection.querySelector("#plant-quantity").value),
        price : Number(formSection.querySelector("#plant-price").value),
        image : formSection.querySelector("#plant-image").value,

    }
    return data.unshift(Newplants)

}