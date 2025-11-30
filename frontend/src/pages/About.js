import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col className="text-center">
          <h1 className="display-4 mb-4">Notre Histoire</h1>
          <p className="lead text-muted">Découvrez l'univers floral qui nous anime depuis plus de 10 ans</p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col lg={6} className="mb-4 mb-lg-0">
          <img 
            src="/images/about-hero.jpg" 
            alt="Notre boutique" 
            className="img-fluid rounded shadow"
            style={{ width: '100%', height: 'auto' }}
          />
        </Col>
        <Col lg={6}>
          <h2 className="mb-4">Une passion pour les fleurs</h2>
          <p className="lead">
            Fondée en 2012, notre boutique de fleurs est née d'une passion commune pour la nature et le bien-être qu'elle procure.
          </p>
          <p>
            Chaque bouquet que nous créons est le fruit d'un savoir-faire artisanal et d'une attention particulière portée à chaque détail. 
            Nous sélectionnons avec soin nos fleurs auprès de producteurs locaux et responsables, pour vous offrir des compositions 
            uniques et éthiques.
          </p>
          <p>
            Notre équipe de fleuristes passionnés met tout son cœur à créer des bouquets qui racontent une histoire, 
            transmettent des émotions et illuminent votre quotidien.
          </p>
          <Link to="/bouquets" className="btn btn-primary mt-3">
            Découvrir nos bouquets
          </Link>
        </Col>
      </Row>

      <Row className="my-5 py-5 bg-light rounded-3">
        <Col className="text-center mb-5">
          <h2 className="mb-4">Notre Engagement</h2>
          <p className="lead text-muted">Qualité, éthique et durabilité au cœur de notre démarche</p>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-flower1 text-primary" style={{ fontSize: '2rem' }}></i>
              </div>
              <h4>Fleurs Fraîches</h4>
              <p className="text-muted">
                Des fleurs fraîchement coupées et livrées avec soin pour une durée de vie optimale.
              </p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-tree text-success" style={{ fontSize: '2rem' }}></i>
              </div>
              <h4>Éco-responsable</h4>
              <p className="text-muted">
                Une démarche éco-responsable avec des emballages recyclables et une gestion durable des ressources.
              </p>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-heart text-warning" style={{ fontSize: '2rem' }}></i>
              </div>
              <h4>Service Client</h4>
              <p className="text-muted">
                Une équipe à votre écoute pour vous conseiller et vous accompagner dans votre choix.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="my-5">
        <Col className="text-center">
          <h2 className="mb-4">Rencontrez Notre Équipe</h2>
          <p className="lead text-muted mb-5">Des passionnés à votre service</p>
          
          <Row className="g-4">
            {[
              { name: 'Marie Dubois', role: 'Fleuriste en chef', img: '/images/team-1.jpg' },
              { name: 'Jean Dupont', role: 'Responsable approvisionnement', img: '/images/team-2.jpg' },
              { name: 'Sophie Martin', role: 'Designer floral', img: '/images/team-3.jpg' },
            ].map((member, index) => (
              <Col md={4} key={index}>
                <Card className="border-0 h-100">
                  <div 
                    className="rounded-circle overflow-hidden mx-auto mt-4" 
                    style={{ width: '200px', height: '200px' }}
                  >
                    <img 
                      src={member.img} 
                      alt={member.name}
                      className="img-fluid"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <Card.Body className="text-center">
                    <h4 className="mt-3">{member.name}</h4>
                    <p className="text-muted">{member.role}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      <Row className="bg-light p-5 rounded-3 my-5">
        <Col lg={8} className="mx-auto text-center">
          <h2 className="mb-4">Prêt à découvrir nos créations ?</h2>
          <p className="lead mb-4">
            Parcourez notre collection de bouquets uniques et laissez-vous séduire par la beauté de nos compositions florales.
          </p>
          <Link to="/bouquets" className="btn btn-primary btn-lg me-2">
            Voir nos bouquets
          </Link>
          <Link to="/contact" className="btn btn-outline-primary btn-lg ms-2">
            Nous contacter
          </Link>
        </Col>
      </Row>
    </Container>
  );
};

export default About;
