import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="logo">
                    Dental<span>Cases</span>
                </Link>

                <Link to="/" className="nav-link">
                    Articles
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;