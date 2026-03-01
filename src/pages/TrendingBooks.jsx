import "./TrendingBooks.css";

const trendingBooks = [
  {
    title: "Hard Place",
    author: "Douglas Stewart",
    image: "https://manybooks.net/sites/default/files/styles/220x330sc/public/2024-12/71mRPaJ2ZSL._SL1500_.jpg?itok=Zjq7iGjx",
  },
  {
    title: "Little Lost Girl",
    author: "Graham Wilson",
    image: "https://upload.wikimedia.org/wikipedia/en/8/83/Little_Girl_Lost_-_The_Delimar_Vera_Story.jpg",
  },
  {
    title: "The Eye of Nefertiti",
    author: "Maria Luisa Lang",
    image: "https://m.media-amazon.com/images/I/71QOphb1y0L._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "Just Visiting",
    author: "Graham Wilson",
    image: "https://m.media-amazon.com/images/I/71P7QeZm-OL._UF1000,1000_QL80_.jpg",
  },
  {
    title: "The Pharaoh's Cat",
    author: "Maria Luisa Lang",
    image: "https://m.media-amazon.com/images/I/71K1KkDTifL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "The Eye of Nefertiti",
    author: "Maria Luisa Lang",
    image: "https://m.media-amazon.com/images/I/71QOphb1y0L._AC_UF1000,1000_QL80_.jpg",
  },
];

const TrendingBooks = () => {
  return (
    <div className="trending-books">
      <h2>
        <span className="heading-bold">TRENDING BOOKS</span>{" "}
        <span className="view-all">(view all)</span>
      </h2>
      <div className="book-list">
        {trendingBooks.map((book, index) => (
          <div key={index} className="book-item">
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingBooks;
