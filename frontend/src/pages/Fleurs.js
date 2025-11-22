
import FleurCard from "../components/FleurCard"

const Fleurs = ({ fleurs, ajouterAuPanier }) => {
  console.log("Fleurs loaded", Array.isArray(fleurs) ? fleurs.length : fleurs);
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Nos Fleurs</h2>
        <p className="lead text-muted">Sélectionnez vos fleurs préférées pour créer votre propre bouquet</p>
      </div>
      <div className="row g-4">
        {fleurs.map((fleur) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={fleur.id}>
            <FleurCard fleur={fleur} ajouterAuPanier={ajouterAuPanier} />
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-5" role="alert">
        <i className="bi bi-info-circle me-2"></i>
        <strong>Astuce:</strong> Créez votre bouquet personnalisé en sélectionnant plusieurs fleurs!
      </div>
    </div>
  )
}

export default Fleurs