
"use client"

import { Link } from "react-router-dom"

export default function FleurCard({ fleur, ajouterAuPanier }) {
  const { id, nom, descr, image, prix } = fleur

  return (
    <div
      className="card h-100 shadow-sm border-0" 
      style={{ transition: "transform 0.3s ease"}}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <img
        src={image || "/images/placeholder.svg"}
        className="card-img-top"
        alt={nom}
        style={{ height: "200px", objectFit: "cover" }}
      />
      
 

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{nom}</h5>
        <p className="card-text text-muted small flex-grow-1">{descr}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="text-success fw-bold">{prix.toFixed(2)} DA</span>
          <div className="btn-group">
            <Link to={`/product/fleur/${id}`} className="btn btn-sm btn-outline-success">
              <i className="bi bi-eye"></i>
            </Link>
            <button className="btn btn-sm btn-outline-success"
              onClick={() => ajouterAuPanier(fleur, "fleur")}>
              <i className="bi bi-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}