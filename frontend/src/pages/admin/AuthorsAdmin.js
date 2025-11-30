import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Modal, Form, Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { authorService } from '../../services/authorService';

const AuthorsAdmin = () => {
  const [authors, setAuthors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    birthDate: '',
    biography: '',
    nationality: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAuthors();
  }, []);

  const loadAuthors = async () => {
    try {
      const data = await authorService.getAll();
      setAuthors(data);
    } catch (err) {
      setError('Erreur lors du chargement des auteurs');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingAuthor) {
        await authorService.update(editingAuthor.id, formData);
        setSuccess('Auteur mis à jour avec succès');
      } else {
        await authorService.create(formData);
        setSuccess('Auteur créé avec succès');
      }
      setShowModal(false);
      loadAuthors();
      resetForm();
    } catch (err) {
      setError(err.message || 'Une erreur est survenue');
    }
  };

  const handleEdit = (author) => {
    setEditingAuthor(author);
    setFormData({
      name: author.name,
      lastName: author.lastName,
      birthDate: author.birthDate ? author.birthDate.split('T')[0] : '',
      biography: author.biography || '',
      nationality: author.nationality || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet auteur ?')) {
      try {
        await authorService.delete(id);
        setSuccess('Auteur supprimé avec succès');
        loadAuthors();
      } catch (err) {
        setError('Erreur lors de la suppression de l\'auteur');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      lastName: '',
      birthDate: '',
      biography: '',
      nationality: ''
    });
    setEditingAuthor(null);
  };

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestion des Auteurs</h2>
        <Button variant="primary" onClick={() => {
          resetForm();
          setShowModal(true);
        }}>
          Ajouter un auteur
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Nationalité</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {authors.map(author => (
            <tr key={author.id}>
              <td>{author.id}</td>
              <td>{author.lastName}</td>
              <td>{author.name}</td>
              <td>{author.nationality || '-'}</td>
              <td>
                <Button 
                  variant="warning" 
                  size="sm" 
                  className="me-2"
                  onClick={() => handleEdit(author)}
                >
                  <FontAwesomeIcon icon={faEdit} />
                </Button>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => handleDelete(author.id)}
                >
                  <FontAwesomeIcon icon={faTrash} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingAuthor ? 'Modifier un auteur' : 'Ajouter un auteur'}
          </Modal.Title>
        </Modal.Header>
        <form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Prénom *</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Nom *</Form.Label>
              <Form.Control
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Date de naissance</Form.Label>
              <Form.Control
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Nationalité</Form.Label>
              <Form.Control
                type="text"
                name="nationality"
                value={formData.nationality}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Biographie</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="biography"
                value={formData.biography}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Annuler
            </Button>
            <Button variant="primary" type="submit">
              {editingAuthor ? 'Mettre à jour' : 'Créer'}
            </Button>
          </Modal.Footer>
        </form>
      </Modal>
    </Container>
  );
};

export default AuthorsAdmin;
