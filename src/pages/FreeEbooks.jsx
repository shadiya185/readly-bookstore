import "./FreeEbooks.css";
import { useState } from "react";

const books = [
  {
    title: "The Book of Light",
    author: "Sally Gallot-Reeves",
    price: "$0.99",
    originalPrice: "$3.99",
    image: "https://manybooks.net/sites/default/files/styles/220x330_ebook/public/webform/ebook_feature_application/10663/cover.jpg?itok=8c-OeySy",
  },
  {
    title: "Empire of Others",
    author: "Sam Amin Shah",
    price: "$0.99",
    originalPrice: "$4.99",
    image: "https://manybooks.net/sites/default/files/styles/220h330sc_new/public/webform/ebook_feature_application/10791/eoo-v12-%282025.jpg?itok=DU1VLWim",
  },
  {
    title: "Take Me To The Cabin",
    author: "Kaci Rose",
    price: "$0.99",
    originalPrice: "$4.99",
    image: "https://m.media-amazon.com/images/I/910pCQdBK+S._UF1000,1000_QL80_.jpg",
  },
  {
    title: "Emotional Intelligence ",
    author: "J. Finn",
    price: "Free",
    originalPrice: "$9.99",
    image: "https://www.justkindlebooks.com/wp-content/uploads/2025/01/Emotional-Intelligence-Insights-for-Self-Mastery.jpg",
  },
  {
    title: "The Chronicles ",
    author: "E. J. Wenstrom",
    price: "$2.99",
    originalPrice: "$9.99",
    image: "https://m.media-amazon.com/images/I/71alXDm-eqL._AC_SX148_SY213_QL70_.jpg",
  },
  {
    title: "Operation Storm’s Eye",
    author: "E.S. Benton",
    price: "$0.99",
    originalPrice: "$3.99",
    image: "https://m.media-amazon.com/images/I/71b8Wg2cQ2L._AC_UF1000,1000_QL80_.jpg",
  },
];

const FreeEbooks = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (book) => {
    setCart([...cart, book]);
    alert(`${book.title} added to cart!`);
  };

  return (
    <div className="free-ebooks">
      <h2>
        FREE EBOOKS AND DEALS <span>(view all)</span>
      </h2>
      <div className="ebook-list">
        {books.map((book, index) => (
          <div key={index} className="ebook-item">
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
            <p className="author">{book.author}</p>
            <p className="price">
              <span className="current-price">{book.price}</span>{" "}
              <span className="original-price">{book.originalPrice}</span>
            </p>
            <button className="add-to-cart" onClick={() => addToCart(book)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FreeEbooks;
