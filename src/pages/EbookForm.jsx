import React from "react";
import { Formik } from "formik";
import * as yup from "yup";
import { Form, Button, Col, Row, Card } from "react-bootstrap";
import "./EbookForm.css";

function EbookForm() {
  const books = JSON.parse(localStorage.getItem("books")) || [];

  const schema = yup.object().shape({
    bookName: yup.string().required("Book Name is required"),
    bookDescription: yup.string().required("Book Description is required"),
    bookPrice: yup.string().required("Book Price is required"),
    bookAuthor: yup.string().required("Book Author is required"),
    bookPhoto: yup.string().required("Book Photo URL is required"),
  });

  const handleBookAdd = (book) => {
    book.id = Date.now();
    books.push(book);
    localStorage.setItem("books", JSON.stringify(books));
    console.log(books);
  };

  return (
    <div className="form-container">
      <Card className="form-card">
        <Card.Body>
          <h2 className="form-title">📚 Add a New eBook</h2>
          <Formik
            validationSchema={schema}
            onSubmit={handleBookAdd}
            initialValues={{
              bookName: "",
              bookDescription: "",
              bookPrice: "",
              bookAuthor: "",
              bookPhoto: "",
            }}
          >
            {({ handleSubmit, handleChange, values, touched, errors }) => (
              <Form noValidate onSubmit={handleSubmit}>
                <Row className="mb-3">
                  {/* Book Name */}
                  <Form.Group as={Col} md="12" controlId="validationFormik01">
                    <Form.Label>📖 Book Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="bookName"
                      placeholder="Enter Book Name"
                      value={values.bookName}
                      onChange={handleChange}
                      isValid={touched.bookName && !errors.bookName}
                      isInvalid={!!errors.bookName}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.bookName}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Book Description */}
                  <Form.Group as={Col} md="12" controlId="validationFormik02">
                    <Form.Label>📝 Book Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="bookDescription"
                      placeholder="Enter Book Description"
                      value={values.bookDescription}
                      onChange={handleChange}
                      isValid={touched.bookDescription && !errors.bookDescription}
                      isInvalid={!!errors.bookDescription}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.bookDescription}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Book Price */}
                  <Form.Group as={Col} md="12" controlId="validationFormik03">
                    <Form.Label>💰 Book Price</Form.Label>
                    <Form.Control
                      type="text"
                      name="bookPrice"
                      placeholder="Enter Book Price (e.g., $9.99)"
                      value={values.bookPrice}
                      onChange={handleChange}
                      isValid={touched.bookPrice && !errors.bookPrice}
                      isInvalid={!!errors.bookPrice}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.bookPrice}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Book Author */}
                  <Form.Group as={Col} md="12" controlId="validationFormik04">
                    <Form.Label>👤 Book Author</Form.Label>
                    <Form.Control
                      type="text"
                      name="bookAuthor"
                      placeholder="Enter Author Name"
                      value={values.bookAuthor}
                      onChange={handleChange}
                      isValid={touched.bookAuthor && !errors.bookAuthor}
                      isInvalid={!!errors.bookAuthor}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.bookAuthor}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Book Photo */}
                  <Form.Group as={Col} md="12" controlId="validationFormik05">
                    <Form.Label>📷 Book Cover URL</Form.Label>
                    <Form.Control
                      type="text"
                      name="bookPhoto"
                      placeholder="Enter Book Cover Image URL"
                      value={values.bookPhoto}
                      onChange={handleChange}
                      isValid={touched.bookPhoto && !errors.bookPhoto}
                      isInvalid={!!errors.bookPhoto}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.bookPhoto}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Row>

                {/* Submit Button */}
                <Button type="submit" className="submit-btn">
                  Add eBook 📚
                </Button>
              </Form>
            )}
          </Formik>
        </Card.Body>
      </Card>
    </div>
  );
}

export default EbookForm;
