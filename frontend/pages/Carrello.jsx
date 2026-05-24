export default function Carrello({ cart }){
    return (
        <div className="container d-flex align-content-center">
            {cart.map((product)=>(
                    <div className="card" key={product.id} style={{ width: "18rem" }}>
                    <img src="" className="card-img-top" alt={product.name}/>
                        <div className="card-body">
                            <h5 className="card-title">{product.name}</h5>
                            <p className="card-text">{product.description}</p>
                            <a href="#" className="btn btn-primary">Compra</a>
                        </div>
                </div>
            ))}
        </div>
    )
}