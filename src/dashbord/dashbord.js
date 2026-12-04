
export function setcatogory(data) {
    // const filterGa=data.map((e)=>{
    //    return  e.category;
    // })
    // const felterrepeat=new Set(filterGa)
    document.getElementById("total-references").textContent=data.length;
}
export function Quantité (data) {
    const Quantite =data.reduce((total,sum)=>total+sum.quantity ,0)
        document.getElementById("total-quantity").textContent=Quantite;

    
}
export function Valeurtotale(data){
        const total =data.reduce((total,sum)=>total+sum.price,0)
                document.getElementById("total-stock-value").textContent=total;
    
}
export function Stockcritique(data) {

    const filter = data.filter((e)=>e.quantity<=5)
    console.log(filter);
    
        document.getElementById("total-critical-stock").textContent=filter.length;

}
