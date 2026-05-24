import { useState, useEffect } from "react";
import Lista from "./Lista";

export default function FiltroCategoria({ addToCart }) {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        async function getData() {
            const url = "http://127.0.0.1:3333/api/products";
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Stato della risposta: ${response.status}`);
                }

                const rawData = await response.json();
                console.log(rawData);

                setProducts(rawData.data);

            } catch (error) {
                console.error(error.message);
            }
        }

        getData();
    }, []);

    
    useEffect(() => {
        async function getData() {
            const url = "http://127.0.0.1:3333/api/categories";
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Stato della risposta: ${response.status}`);
                }

                const rawData = await response.json();
                console.log(rawData);

                setCategories(rawData.data);

            } catch (error) {
                console.error(error.message);
            }
        }

        getData();
    }, []);

    const prodottiFiltrati = selectedCategory === ""
        ? products
        : products.filter((product) => product.categoryId === selectedCategory);

    return (
        <>
        <div className="d-flex justify-content-center gap-2 mb-4">
            {categories.map((category)=>
            (
            <button type="button" 
            key={category.id} 
            onClick={()=>(setSelectedCategory(category.id),  console.log(selectedCategory))} 
            className={selectedCategory === category.id ? "btn btn-success" : "btn btn-primary" }>
                {category.name} {/*contenuto */}
            </button>))}
            <button type="button"  
            onClick={()=>(setSelectedCategory(""),  console.log(selectedCategory))} 
            className="btn btn-primary">
                Resetta filtro
            </button>
        </div>
        <Lista products={prodottiFiltrati} addToCart={addToCart} />
        </>
    )
}