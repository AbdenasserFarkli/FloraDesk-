 export async function   getdata() {
try {
    const res = await fetch("./src/data/plantsApi.json");
    if (!res.ok) {
        throw new Error(`some thing worng ${res.status}`);
        
        
    }
const data = await res.json();
return data 

} catch (error) {
console.error(error.message);    
}
        throw error;

    
}
