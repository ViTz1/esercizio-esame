import Lista from "../components/Lista"
import FiltroCategoria from "../components/FiltroCategoria"

export default function Prodotti({ addToCart }){
    return (
        <div className="container py-4">
            <h2 className="mb-4 text-center">I nostri Prodotti</h2>
            <FiltroCategoria addToCart={addToCart} />
        </div>
    )
}