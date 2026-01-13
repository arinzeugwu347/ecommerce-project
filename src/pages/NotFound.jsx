import HeaderComponent from "../components/HeaderComponent";
import './home/HomePage.css';

function NotFound () {
    let cart = []
    return (
        <>
            <HeaderComponent cart={cart} />

            <div className="home-page">
                <div className="error-item">
                    404 | Not Found 
                </div>
            </div>
        </>
    );
}

export default NotFound