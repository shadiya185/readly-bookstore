import './Banner.css'

const Banner = () => {
  return (
    <div className="coffee-culture">
      <div className="header">
        <h2>DISCOVER AND SELL BOOKS EASILY!</h2>
        <a href="#discover-more" className="discover-more">
          Discover More
        </a>
      </div>
      <div className="content">
        <img
          src="https://assets.weforum.org/article/image/JMF96ETfn1kSViVnUou1Z0XIDwWcPpT5mrPc7-ytpAc.jpg"
          alt="Coffee Brewing"
          className="background-image"
        />
        <div className="overlay">
          <span className="badge">Read.Learn.Grow</span>
          <h3>Buy,Sell & Explore Thousands of eBooks</h3>
          <p>
           Explore a World of eBooks, Right at Your Fingertips!
          </p>
          <button className="learn-more">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
