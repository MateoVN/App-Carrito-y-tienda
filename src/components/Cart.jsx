import { useId } from "react";
import { CartIcon, ClearCartIcon } from "./icons";
import "./Cart.css"
import { useCart } from "../hooks/useCart";

export function CartItem ({thumbnail, price, title, quantity, addToCart}) {
    return(
        <li>
            <img
                src={thumbnail}
                alt={title}/>
            <div>
                <strong>{title}</strong> - ${price}
            </div>
            <footer>
                <small>
                    Qty:{quantity}
                </small>
                <button onClick={addToCart}>+</button>
            </footer>
        </li>
    )
}
export function Cart () {

    const cartCheckboxId = useId()
    const {cart, clearCart, addToCart} = useCart()
return(
    <>
        <label htmlFor={cartCheckboxId} className="cart-button">
            <CartIcon />
        </label>
        <input type="Checkbox" id={cartCheckboxId} hidden/>

        <aside className="cart">
            <ul>
                {cart.map(product =>(
                    <CartItem 
                        key={product.id} 
                        addToCart={() => addToCart(product)}
                        {... product}
                        />
                ))}
            </ul>
            <button id="last-button-cart" onClick={clearCart}>
                <ClearCartIcon/>
            </button>
        </aside>
    </>
)
}