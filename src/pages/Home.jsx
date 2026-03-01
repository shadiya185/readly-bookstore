import BrowseGenres from "./BrowseGenres";
import FreeEbooks from "./FreeEbooks";
import Banner from "./Banner";
import TrendingBooks from "./TrendingBooks";
function Home(){
    return(
        <>
        <Banner/>
        <BrowseGenres/>
        <FreeEbooks/>
        <TrendingBooks/>
        </>
    );
}
export default Home;