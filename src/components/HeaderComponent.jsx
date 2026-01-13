import { useState } from 'react'
import { NavLink, useNavigate, useSearchParams } from 'react-router'
import CartIcon from '../assets/icons/cart-icon.png'
import SearchIcon from '../assets/icons/search-icon.png'
import LogoWhite from '../assets/images/logo-white.png'
import MobileLogoWhite from '../assets/images/mobile-logo-white.png'
import './Header.css';

function HeaderComponent({ cart }) {
    const navigate = useNavigate('search');
    const [searchParams] = useSearchParams();

    // I need to use a different variable name since "search"
    // is already being used below.
    const searchText = searchParams.get('search');

    // || '' is a shortcut. It means if searchText does not exist
    // it will use a default value of ''.
    const [search, setSearch] = useState(searchText || '');

    const searchInput = (event) => {
        setSearch(event.target.value)
    }

    const searchButton = () => {
        navigate(`/search=${search}`);
        console.log('Searching');
    }

    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    })



    return (
        <>
            <div className="header">
                <div className="left-section">
                    <NavLink to="/" className="header-link">
                        <img
                            className="logo"
                            data-testid="header-logo"
                            src={LogoWhite}
                        />
                        <img
                            className="mobile-logo"
                            data-testid="header-mobile-logo"
                            src={MobileLogoWhite}
                        />
                    </NavLink>
                </div>

                <div className="middle-section">
                    <input
                        className="search-bar"
                        data-testid="header-search-bar"
                        type="text"
                        placeholder="Search"
                        onClick={searchInput}
                    />

                    <button 
                        className="search-button"
                        data-testid="header-search-button"
                        onClick={searchButton}
                    >
                        <img 
                            className="search-icon"
                            src={SearchIcon} 
                        />
                    </button>
                </div>

                <div className="right-section">
                    <NavLink className="orders-link header-link" data-testid="header-orders-link" to="/orders">

                        <span className="orders-text">Orders</span>
                    </NavLink>

                    {/* <a className="orders-link header-link" >
                        <span className="orders-text"
                        onClick={() => {
                            axios.post('api/reset');
                            console.log(axios);
                        }}
                        >Reset</span>
                    </a> */}



                    <NavLink className="cart-link header-link"  data-testid="header-cart-link" to="/checkout">
                        <img className="cart-icon" src={CartIcon} />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </NavLink>
                </div>
            </div>
        </>
    );
}

export default HeaderComponent;