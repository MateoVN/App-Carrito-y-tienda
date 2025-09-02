import { Products } from "./components/Products"
import { Header } from "./components/Header"
import {products as initialProducts} from "./mocks/products.json"
import { useFilters } from "./hooks/useFilters"
import { Footer } from "./components/Footer"
import { Cart } from "./components/Cart"
import { CartProvider } from "./context/cart"
import { useProducts } from "./hooks/useproducts"



function App() {

  const {filterProducts} = useFilters()
  const {products} = useProducts()
  const filteredProducts = filterProducts(products ? initialProducts: products)
  

 
 

  return (
    <CartProvider>
        <Header/>
        <Cart/>
        <Products products={filteredProducts}/>
        <Footer/>
    </CartProvider>
  )
}

export default App
