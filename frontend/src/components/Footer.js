import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="pink text-white mt-5" 
    style={{ background: "linear-gradient(135deg, #f7d8e5 0%, #e88bb1 100%)" }}
    >
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="mb-3">
              <i className="bi bi-flower1 me-2"></i>
              Melyshop
            </h5>
            <p className="text-muted">
              Votre fleuriste de confiance depuis 1895. Nous créons des moments inoubliables avec les plus belles
              fleurs.
            </p>
            <div className="d-flex gap-3">
              <button type="button" className="btn p-0 text-white fs-4" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </button>
              <button type="button" className="btn p-0 text-white fs-4" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </button>
              <button type="button" className="btn p-0 text-white fs-4" aria-label="Twitter">
                <i className="bi bi-twitter"></i>
              </button>
              <button type="button" className="btn p-0 text-white fs-4" aria-label="Pinterest">
                <i className="bi bi-pinterest"></i>
              </button>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="mb-3">Navigation</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/home" className="text-muted text-decoration-none">
                  Accueil
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/bouquets" className="text-muted text-decoration-none">
                  Bouquets
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/fleurs" className="text-muted text-decoration-none">
                  Fleurs
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-muted text-decoration-none">
                  À propos
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="mb-3">Informations</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/contact" className="text-muted text-decoration-none">
                  Contact
                </Link>
              </li>
              <li className="mb-2">
                <button type="button" className="btn p-0 text-muted text-decoration-none">
                  Livraison
                </button>
              </li>
              <li className="mb-2">
                <button type="button" className="btn p-0 text-muted text-decoration-none">
                  Retours
                </button>
              </li>
              <li className="mb-2">
                <button type="button" className="btn p-0 text-muted text-decoration-none">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="mb-3">Contact</h5>
            <ul className="list-unstyled text-muted">
              <li className="mb-2">
                <i className="bi bi-geo-alt me-2"></i>
                123 Rue des Fleurs, 75001 Paris
              </li>
              <li className="mb-2">
                <i className="bi bi-telephone me-2"></i>
                +33 1 23 45 67 89
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope me-2"></i>
                contact@melyshop.fr
              </li>
              <li className="mb-2">
                <i className="bi bi-clock me-2"></i>
                Lun-Sam: 9h-19h
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 bg-secondary" />

        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-muted mb-0">&copy; 2025 Melyshop. Tous droits réservés.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <button type="button" className="btn p-0 text-muted text-decoration-none me-3">
              Mentions légales
            </button>
            <button type="button" className="btn p-0 text-muted text-decoration-none me-3">
              Confidentialité
            </button>
            <button type="button" className="btn p-0 text-muted text-decoration-none">
              CGV
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}