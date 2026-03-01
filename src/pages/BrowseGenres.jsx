import "./BrowseGenres.css";

const genres = [
  { name: "Romance", image: "https://i.pinimg.com/236x/86/38/b2/8638b2ad6d29868555f5676c20b2b395.jpg" },
  { name: "Action & Adventure", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtQILNByxVPIr6Q1CTmzdr1xYVq04T9lbDNw&s" },
  { name: "Mystery & Thriller", image: "https://as2.ftcdn.net/v2/jpg/07/19/76/19/1000_F_719761933_rwk3zF8M3ipyOIc9BkPlyIZ99NbnCrb5.jpg" },
  { name: "Biographies & History", image: "https://www.saturdayeveningpost.com/wp-content/uploads/satevepost/rockwell-portrait-400x501.jpg" },
  { name: "Children’s", image: "https://www.indiaart.com/Paintings/12281/large/21916.jpg.ashx?height=350" },
  { name: "Young Adult", image: "https://i.pinimg.com/236x/33/60/87/3360871e2d11e54f4f825d8115c86acf.jpg" },
  { name: "Fantasy", image: "https://rukminim2.flixcart.com/image/850/1000/krdtlzk0/poster/b/l/7/medium-fantasy-art-fantasy-girl-wings-angel-poster-original-imag56npxqxtz3kt.jpeg?q=90&crop=false" },
  { name: "Historical Fiction", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEvsdFzx_hPy0r92GTJUHhoZW9mNBMt-TJYA&s" },
  { name: "Horror", image: "https://i.etsystatic.com/21028227/r/il/06846e/5328527759/il_570xN.5328527759_av9t.jpg" },
  { name: "Literary Fiction", image: "https://buffaloakg.org/sites/default/files/styles/fixed_height_medium/public/artwork/1941_010_o2.jpg?itok=iyhnkKV4" },
  { name: "Non-Fiction", image: "https://www.hireawriter.us/hubfs/5-4.png" },
  { name: "Science Fiction", image: "https://i.pinimg.com/1200x/f0/c3/51/f0c351b483d711685e67f3620354209f.jpg" },
];

const BrowseGenres = () => {
  return (
    <div className="browse-genres">
      <h2>BROWSE GENRES <span>(view all)</span></h2>
      <div className="genre-grid">
        {genres.map((genre, index) => (
          <div key={index} className="genre-item">
            <img src={genre.image} alt={genre.name} />
            <div className="genre-overlay">
              <span>{genre.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseGenres;
