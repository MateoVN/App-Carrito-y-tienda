import { useEffect, useState } from "react";
import { allProducts } from "../data/products";

export function useProducts() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const productData = await allProducts();
                const productFormatted = productData.products.map(product => ({

                    id: product.id_product,
                    title: product.title,
                    description: product.description,
                    price: product.price,
                    discountPercentage: product.discountPercentage,
                    rating: product.rating,
                    brand: product.brand,
                    category: product.category,
                    thumbnail: product.miniature,
                    image: product.image,
                }));
                setProducts(productFormatted);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };

        fetchProducts();
    }, []);

    return { products };
}