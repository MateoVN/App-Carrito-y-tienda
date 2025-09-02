import { useContext } from "react"
import "./Footer.css"
import { FiltersContext } from "../context/filters.jsx"
import { CartContext } from "../context/cart.jsx"
export function Footer(){
    const {filters} = useContext(FiltersContext)
    const {cart} = useContext(CartContext)
    return(
        <footer className="footer">
            <h4> Prueba tecnica de React * 
                <span>@matudev</span>
            </h4>
            <h5>Shopping cart con useContetx & useReducer</h5>
            <h5>Categoria: {filters.category} / Precio Minimo: {filters.minPrice}</h5>
            
        </footer>
    )
}