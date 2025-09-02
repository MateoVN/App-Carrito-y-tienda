import { useContext, useId, useState } from "react"
import "./Filters.css"
import { FiltersContext } from "../context/filters"

export function Filters(){

    const {filters, setFilters} = useContext(FiltersContext)
    const minPriceFiltersId = useId()
    const categoryFiltersId = useId()

    const handleOnChangeMinPrice = (event) => {
        setFilters(prevState =>({
            ...prevState,
            minPrice:event.target.value
        }))
    }
    const handleOnChangeCategory = (event) =>{
        setFilters(prevState =>({
            ...prevState,
            category:event.target.value
        }))
    }

    return(
        <section className="filters">
            <div>
                <label htmlFor={minPriceFiltersId}>Price</label>
                <input 
                    type="range" 
                    id={minPriceFiltersId} 
                    min={0} 
                    max={10000}
                    value={filters.minPrice}
                    onChange={handleOnChangeMinPrice} />
                <span>{filters.minPrice}</span>
            </div>
            <div>
                <label htmlFor={categoryFiltersId}>Category</label>
                <select 
                    name="category" 
                    id={categoryFiltersId}
                    onChange={handleOnChangeCategory}>
                    <option value="all">All</option>
                    <option value="laptops">Laptop</option>
                    <option value="smartphones">SmartPhone</option>
                </select>
            </div>
        </section>
    )

}