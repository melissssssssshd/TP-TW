import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // TODO: Implémenter la logique d'envoi du formulaire
      console.log('Formulaire soumis:', formData);
      // Simuler l'envoi
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitted(true);
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
      console.error('Erreur lors de l\'envoi du formulaire:', err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-5">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '100px', height: '100px' }}>
                  <i className="bi bi-check2-circle text-success" style={{ fontSize: '3rem' }}></i>
                </div>
                <h2 className="mb-3">Message envoyé !</h2>
                <p className="lead text-muted mb-4">
                  Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
                </p>
                <Button href="/" variant="primary" className="mt-3">
                  Retour à l'accueil
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col className="text-center">
          <h1 className="display-5 mb-3">Contactez-nous</h1>
          <p className="lead text-muted">Une question ? Une demande particulière ? Nous sommes là pour vous répondre.</p>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={5}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <h3 className="h4 mb-4">Nos coordonnées</h3>
              
              <div className="d-flex mb-4">
                <div className="me-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <FaMapMarkerAlt className="text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="h6 mb-1">Adresse</h4>
                  <p className="mb-0 text-muted">
                    123 Avenue des Fleurs<br />
                    75000 Paris, France
                  </p>
                </div>
              </div>

              <div className="d-flex mb-4">
                <div className="me-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <FaPhone className="text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="h6 mb-1">Téléphone</h4>
                  <p className="mb-0">
                    <a href="tel:+33123456789" className="text-decoration-none text-muted">
                      +33 1 23 45 67 89
                    </a>
                  </p>
                </div>
              </div>

              <div className="d-flex mb-4">
                <div className="me-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <FaEnvelope className="text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="h6 mb-1">Email</h4>
                  <p className="mb-0">
                    <a href="mailto:contact@boutiquefleurs.fr" className="text-decoration-none text-muted">
                      contact@boutiquefleurs.fr
                    </a>
                  </p>
                </div>
              </div>

              <div className="d-flex">
                <div className="me-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <FaClock className="text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="h6 mb-1">Horaires d'ouverture</h4>
                  <ul className="list-unstyled text-muted mb-0">
                    <li>Lundi - Vendredi: 9h00 - 19h00</li>
                    <li>Samedi: 9h00 - 18h00</li>
                    <li>Dimanche: Fermé</li>
                  </ul>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h3 className="h4 mb-4">Envoyez-nous un message</h3>
              
              {error && <Alert variant="danger">{error}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Group controlId="formName">
                      <Form.Label>Votre nom complet *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Group controlId="formEmail">
                      <Form.Label>Votre email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3" controlId="formSubject">
                  <Form.Label>Sujet *</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Label>Votre message *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <div className="ratio ratio-21x9 rounded-3 overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.991608001912!2d2.292292615674813!3d48.85837007928747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr" 
              width="600" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
              title="Carte de localisation"
            ></iframe>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
