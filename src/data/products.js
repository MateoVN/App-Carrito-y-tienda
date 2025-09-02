export async function allProducts(){
    const url = "http://192.168.100.50:8000/products/all";

    try{
        const response = await fetch(url, {method:"GET"});
        if(!response){
            console.log(response.text())
             throw new Error(`Fallo el fetch ${response.status}`)
        }

        
        const productsFormatted = await response.json();

        return productsFormatted;

        
    }catch (e){
        console.error("Hubo un error al comunicarse con la bd",e)
    }
}