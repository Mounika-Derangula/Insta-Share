import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router'
import Cookies from 'js-cookie'

import './index.css'

const LoginForm = () => {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitLoginForm = async event => {
    event.preventDefault()

    setIsLoading(true)
    setShowError(false)
    setErrorMsg('')

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch('https://apis.ccbp.in/login', options)
      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {
          expires: 30,
        })

        navigate('/', {replace: true})
      } else {
        setShowError(true)
        setErrorMsg(data.error_msg)
      }
    } catch (error) {
      setShowError(true)
      setErrorMsg('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-image-container">
          <img
            src="https://i.postimg.cc/hP30w87p/login-img.png"
            alt="website login"
            className="login-image"
          />
        </div>

        <div className="login-form-container">
          <img
            src="https://i.postimg.cc/JnDysJhG/logo.png"
            alt="website logo"
            className="website-logo"
          />
          <h1 className="website-name">Insta Share</h1>

          <form className="login-form" onSubmit={onSubmitLoginForm}>
            <label htmlFor="username">USERNAME</label>

            <input
              id="username"
              type="text"
              value={username}
              onChange={event => setUsername(event.target.value)}
              placeholder="Username"
            />

            <label htmlFor="password">PASSWORD</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Password"
            />

            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </button>

            {showError && <p className="error-message">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginForm
