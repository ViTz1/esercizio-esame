import { useState, useEffect } from "react";

export default function Lista({ products, addToCart }) {
    return (
            <div className="row">
                {products.map((product)=>(
                    <div className="card" key={product.id} style={{ width: "18rem" }}>
                    <img src="" className="card-img-top" alt={product.name}/>
                        <div className="card-body">
                            <h5 className="card-title">{product.name}</h5>
                            <p className="card-text">{product.description}</p>
                            <button className="btn btn-primary" onClick={()=>addToCart(product)}>Compra</button>
                        </div>
                </div>
                ))}
            </div>
    )
}