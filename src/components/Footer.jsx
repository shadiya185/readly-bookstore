import "./Footer.css"
const Footer = () => {
    return (
      <footer className="bg-darkBlue text-white py-8">
        <div className="container mx-auto px-6 grid grid-cols-4 gap-6">
          {/* Library Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Library</h3>
            <ul className="mt-2 space-y-2 text-gray-400">
              <li><a href="#">Genres</a></li>
              <li><a href="#">Languages</a></li>
              <li><a href="#">Authors</a></li>
            </ul>
          </div>
  
          {/* Community Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Community</h3>
            <ul className="mt-2 space-y-2 text-gray-400">
              <li><a href="#">Articles</a></li>
              <li><a href="#">Author Interviews</a></li>
              <li><a href="#">Newsletter</a></li>
            </ul>
          </div>
  
          {/* Company Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Company</h3>
            <ul className="mt-2 space-y-2 text-gray-400">
              <li><a href="#">Author Services</a></li>
              <li><a href="#">About / Contact</a></li>
              <li><a href="#">Accessibility Statement</a></li>
            </ul>
          </div>
  
          {/* Follow Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300">Follow</h3>
            <ul className="mt-2 space-y-2 text-gray-400">
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Instagram</a></li>
            </ul>
          </div>
        </div>
  
        {/* Copyright Section */}
        <div className="text-center text-gray-400 mt-6 border-t border-gray-600 pt-4">
          <p>© 2025 Advertical Media LLC. All Rights Reserved.</p>
          <p><a href="#" className="underline">Terms</a> - <a href="#" className="underline">Privacy</a></p>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  