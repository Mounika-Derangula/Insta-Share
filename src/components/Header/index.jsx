import {useState} from 'react'
import {Link, useNavigate} from 'react-router'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'

import './index.css'

const Header = ({searchInput = '', onChangeSearchInput, onSearch}) => {
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState(searchInput)

  const onChangeInput = event => {
    const value = event.target.value

    setSearchText(value)

    if (onChangeSearchInput) {
      onChangeSearchInput(event)
    }
  }

  const onClickSearch = () => {
    if (onSearch) {
      onSearch()
    }
  }

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  const onClickLogo = () => {
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-content">
        <button type="button" className="logo-button" onClick={onClickLogo}>
          <img
            src="https://i.postimg.cc/JnDysJhG/logo.png"
            alt="website logo"
            className="website-logo"
          />

          <h1 className="website-name">Insta Share</h1>
        </button>

        <div className="header-right-section">
          <div className="search-container">
            <input
              type="search"
              value={searchText}
              placeholder="Search Caption"
              className="search-input"
              onChange={onChangeInput}
            />

            <button
              type="button"
              data-testid="searchIcon"
              className="search-button"
              onClick={onClickSearch}
            >
              <FaSearch />
            </button>
          </div>

          <nav className="navigation-links">
            <Link to="/" className="nav-link">
              Home
            </Link>

            <Link to="/my-profile" className="nav-link">
              Profile
            </Link>

            <button
              type="button"
              className="logout-button"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
