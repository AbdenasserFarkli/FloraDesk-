export async function geoapi(vile) {
    try {
        const res =  await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(vile)}&count=1&countryCode=MA`)
        if (!res.ok) {
            throw new Error(` some thing worng ${res.status}` );
            

            
            
        }
        const data = await res.json()
        return data 


    } catch (error) {
        console.error(error.message)
        throw error

    }

}


export async function gettepeteratur(latitude,longitude) {
    try {
        const res =  await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
        if (!res.ok) {
            throw new Error(` some thing worng ${res.status}` );
            

            
            
        }
        const data = await res.json()
        console.log(data);
        
        return data 


    } catch (error) {
        console.error(error.message)
        throw error

    }

    
}