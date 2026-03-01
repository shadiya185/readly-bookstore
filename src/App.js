import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Home from './pages/Home';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import EbookForm from './pages/EbookForm';
import ListBooks from './pages/ListBooks';
import Footer from './components/Footer';

function App() {
  return (
    <div>
     <Router>
        <Header/> 
        <Routes>
          <Route path='/' Component={Home}/>
          <Route path='/ebookform' Component={EbookForm}/>
          <Route path='/listbooks' Component={ListBooks}/>
        </Routes>
        <Footer/>
        </Router> 
    </div>
  );
}

export default App;
