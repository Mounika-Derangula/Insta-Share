import {useNavigate} from 'react-router'

import './index.css'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="not-found-container">
      <img
        src="https://res.cloudinary.com/dm0dubp2s/image/upload/v1786622289/erroring_2_wupb0g.png"
        alt="page not found"
        className="not-found-image"
      />

      <h1>Page Not Found</h1>

      <p>We are sorry, the page you requested could not be found.</p>

      <button
        type="button"
        className="home-button"
        onClick={() => navigate('/')}
      >
        Home Page
      </button>
    </div>
  )
}

export default NotFound
