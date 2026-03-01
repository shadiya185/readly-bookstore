import { useState } from "react";
import { Col, Container, Image, Row, Table, Card, Button, Modal, Form } from "react-bootstrap";
import "./ListBooks.css";

function ListBooks() {
  const [books, setBooks] = useState(JSON.parse(localStorage.getItem("books")) || []);
  const [showModal, setShowModal] = useState(false);
  const [currentBook, setCurrentBook] = useState(null);

  const handleDelete = (index) => {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
    localStorage.setItem("books", JSON.stringify(updatedBooks));
  };

  const handleEdit = (index) => {
    setCurrentBook({ ...books[index], index });
    setShowModal(true);
  };

  const handleSave = () => {
    const updatedBooks = [...books];
    updatedBooks[currentBook.index] = {
      bookName: currentBook.bookName,
      bookDescription: currentBook.bookDescription,
      bookPrice: currentBook.bookPrice,
      bookAuthor: currentBook.bookAuthor,
      bookPhoto: currentBook.bookPhoto,
    };
    setBooks(updatedBooks);
    localStorage.setItem("books", JSON.stringify(updatedBooks));
    setShowModal(false);
  };

  return (
    <Container className="list-container">
      <Row>
        <Col className="mt-3">
          <Card className="list-card">
            <Card.Body>
              <h2 className="list-title">📚 Available eBooks</h2>
              {books.length > 0 ? (
                <Table striped bordered hover responsive className="text-center">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>📖 Book Name</th>
                      <th>📝 Description</th>
                      <th>💰 Price</th>
                      <th>👤 Author</th>
                      <th>📷 Cover</th>
                      <th>🖉 Edit</th>
                      <th>🗑 Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{book.bookName}</td>
                        <td>{book.bookDescription}</td>
                        <td>${book.bookPrice}</td>
                        <td>{book.bookAuthor}</td>
                        <td>
                          <Image src={book.bookPhoto} alt="cover" width={50} rounded />
                        </td>
                        <td>
                          <Button variant="warning" size="sm" onClick={() => handleEdit(index)}>
                            🖉
                          </Button>
                        </td>
                        <td>
                          <Button variant="danger" size="sm" onClick={() => handleDelete(index)}>
                            🗑
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="empty-text">No books available. Please add some books.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Book</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentBook && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Book Name</Form.Label>
                <Form.Control
                  type="text"
                  value={currentBook.bookName}
                  onChange={(e) => setCurrentBook({ ...currentBook, bookName: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  value={currentBook.bookDescription}
                  onChange={(e) => setCurrentBook({ ...currentBook, bookDescription: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Price</Form.Label>
                <Form.Control
                  type="number"
                  value={currentBook.bookPrice}
                  onChange={(e) => setCurrentBook({ ...currentBook, bookPrice: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Author</Form.Label>
                <Form.Control
                  type="text"
                  value={currentBook.bookAuthor}
                  onChange={(e) => setCurrentBook({ ...currentBook, bookAuthor: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Cover Image URL</Form.Label>
                <Form.Control
                  type="text"
                  value={currentBook.bookPhoto}
                  onChange={(e) => setCurrentBook({ ...currentBook, bookPhoto: e.target.value })}
                />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ListBooks;
