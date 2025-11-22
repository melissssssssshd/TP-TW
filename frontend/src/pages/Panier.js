const Panier = ({ panier = [], setPanier }) => {
  const removeItem = (index) => {
    if (!Array.isArray(panier)) return;
    const next = panier.filter((_, i) => i !== index);
    setPanier(next);
  };

  const clearAll = () => {
    setPanier([]);
  };

  const total = Array.isArray(panier)
    ? panier.reduce((acc, it) => acc + Number(it.prix || 0), 0)
    : 0;

  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Mon Panier</h2>
        <p className="lead text-muted">Vos articles ajoutés.</p>
      </div>
      {Array.isArray(panier) && panier.length > 0 ? (
        <>
          <div className="row g-4">
            {panier.map((item, idx) => (
              <div className="col-12 col-md-6" key={`${item.type}-${item.id}-${idx}`}>
                <div className="card h-100">
                  <div className="row g-0 align-items-center">
                    <div className="col-4">
                      <img
                        src={item.image || "/images/placeholder.svg"}
                        alt={item.nom}
                        className="img-fluid rounded-start"
                        style={{ objectFit: "cover", height: 120, width: "100%" }}
                      />
                    </div>
                    <div className="col-8">
                      <div className="card-body">
                        <h5 className="card-title mb-1">{item.nom}</h5>
                        <p className="card-text text-muted mb-2">{item.type}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-bold text-success">{Number(item.prix).toFixed(2)} DA</span>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(idx)}>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-between align-items-center mt-4">
            <h5 className="mb-0">Total: <span className="text-success">{total.toFixed(2)} DA</span></h5>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary" onClick={clearAll}>Vider le panier</button>
              <button className="btn btn-success">Commander</button>
            </div>
          </div>
        </>
      ) : (
        <div className="alert alert-secondary" role="alert">Votre panier est vide.</div>
      )}
    </div>
  )
}

export default Panier
