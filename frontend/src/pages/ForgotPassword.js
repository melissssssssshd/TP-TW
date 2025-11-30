import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      // TODO: Implémenter la logique de réinitialisation du mot de passe
      console.log('Demande de réinitialisation pour:', email);
      // Simuler l'envoi d'email
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmailSent(true);
      setMessage('Un email de réinitialisation a été envoyé à votre adresse.');
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
      console.error('Erreur de réinitialisation:', err);
    } finally {
      setLoading(false);
    }
  };

  if (emailSent) {
    return (
      <Container className="py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <Card className="shadow-sm">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <i className="bi bi-envelope-check" style={{ fontSize: '4rem', color: '#198754' }}></i>
                  <h2 className="mt-3">Email envoyé !</h2>
                </div>
                
                <Alert variant="success" className="text-center">
                  {message}
                </Alert>
                
                <p className="text-center">
                  Si vous ne recevez pas l'email, vérifiez votre dossier de courrier indésirable ou 
                  <Button variant="link" onClick={() => setEmailSent(false)} className="p-0 ms-1">
                    réessayez
                  </Button>
                  .
                </p>
                
                <div className="text-center mt-4">
                  <Link to="/login" className="btn btn-primary">
                    Retour à la connexion
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <i className="bi bi-key" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
                <h2>Réinitialisation du mot de passe</h2>
                <p className="text-muted">Entrez votre adresse email pour recevoir un lien de réinitialisation</p>
              </div>
              
              {error && <Alert variant="danger">{error}</Alert>}
              {message && <Alert variant="success">{message}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4" controlId="formEmail">
                  <Form.Label>Adresse email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Envoi en cours...' : 'Envoyer le lien de réinitialisation'}
                  </Button>
                </div>
              </Form>
              
              <div className="text-center mt-3">
                <Link to="/login" className="text-decoration-none">
                  <i className="bi bi-arrow-left"></i> Retour à la connexion
                </Link>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default ForgotPassword;
