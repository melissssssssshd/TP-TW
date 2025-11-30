import React, { useState } from 'react';
import { Container, Nav, Tab, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faBox, 
  faLeaf, 
  faCog 
} from '@fortawesome/free-solid-svg-icons';
import AuthorsAdmin from './AuthorsAdmin';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('authors');

  return (
    <Container fluid className="mt-4">
      <h2 className="mb-4">Tableau de bord d'administration</h2>
      
      <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
        <Row>
          <Col md={3}>
            <Nav variant="pills" className="flex-column">
              <Nav.Item>
                <Nav.Link eventKey="authors" className="d-flex align-items-center">
                  <FontAwesomeIcon icon={faUsers} className="me-2" /> Auteurs
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="bouquets" className="d-flex align-items-center">
                  <FontAwesomeIcon icon={faBox} className="me-2" /> Bouquets
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="fleurs" className="d-flex align-items-center">
                  <FontAwesomeIcon icon={faLeaf} className="me-2" /> Fleurs
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="settings" className="d-flex align-items-center">
                  <FontAwesomeIcon icon={faCog} className="me-2" /> Paramètres
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
          
          <Col md={9}>
            <Tab.Content>
              <Tab.Pane eventKey="authors">
                <AuthorsAdmin />
              </Tab.Pane>
              <Tab.Pane eventKey="bouquets">
                <div className="p-3 border rounded">
                  <h4>Gestion des bouquets</h4>
                  <p className="text-muted">Fonctionnalité à venir</p>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="fleurs">
                <div className="p-3 border rounded">
                  <h4>Gestion des fleurs</h4>
                  <p className="text-muted">Fonctionnalité à venir</p>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="settings">
                <div className="p-3 border rounded">
                  <h4>Paramètres</h4>
                  <p className="text-muted">Fonctionnalité à venir</p>
                </div>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </Container>
  );
};

export default AdminDashboard;
