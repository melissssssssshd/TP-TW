import { useState } from "react"

const MonCompte = () => {
  const [mode, setMode] = useState("login")

  const onSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <div className="container my-5" style={{ maxWidth: 560 }}>
      <div className="text-center mb-4">
        <h2 className="display-6 fw-bold">Mon Compte</h2>
        <p className="text-muted">Connectez-vous ou créez un compte</p>
      </div>

      <div className="d-flex gap-2 mb-4 justify-content-center">
        <button
          type="button"
          className="btn"
          style={
            mode === "login"
              ? { backgroundColor: "#e88bb1", borderColor: "#e88bb1", color: "#fff" }
              : { backgroundColor: "transparent", border: "1px solid #e88bb1", color: "#e88bb1" }
          }
          onClick={() => setMode("login")}
        >
          Connexion
        </button>
        <button
          type="button"
          className="btn"
          style={
            mode === "register"
              ? { backgroundColor: "#e88bb1", borderColor: "#e88bb1", color: "#fff" }
              : { backgroundColor: "transparent", border: "1px solid #e88bb1", color: "#e88bb1" }
          }
          onClick={() => setMode("register")}
        >
          Inscription
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={onSubmit}>
            {mode === "register" && (
              <div className="mb-3">
                <label htmlFor="fullname" className="form-label">Nom complet</label>
                <input id="fullname" type="text" className="form-control" placeholder="Votre nom" required />
              </div>
            )}

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" type="email" className="form-control" placeholder="vous@example.com" required />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Mot de passe</label>
              <input id="password" type="password" className="form-control" placeholder="••••••••" required minLength={6} />
            </div>

            {mode === "register" && (
              <div className="mb-3">
                <label htmlFor="confirm" className="form-label">Confirmer le mot de passe</label>
                <input id="confirm" type="password" className="form-control" placeholder="••••••••" required minLength={6} />
              </div>
            )}

            {mode === "login" && (
              <div className="form-check mb-3">
                <input className="form-check-input" type="checkbox" id="remember" />
                <label className="form-check-label" htmlFor="remember">Se souvenir de moi</label>
              </div>
            )}

            <button
              type="submit"
              className="btn w-100"
              style={{ backgroundColor: "#e88bb1", borderColor: "#e88bb1", color: "#fff" }}
            >
              {mode === "login" ? "Se connecter" : "Créer un compte"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default MonCompte