import {useEffect, useState} from 'react'
import {useParams} from 'react-router'
import Cookies from 'js-cookie'

import Header from '../Header'
import Profile from '../Profile'
import apiStatusConstants from '../../constants/APIConstants'

import './index.css'

const UserDetails = () => {
  const {id} = useParams()

  const [profileDetails, setProfileDetails] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getUserDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress)

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(
        `https://apis.ccbp.in/insta-share/users/${id}`,
        options,
      )

      if (response.ok) {
        const data = await response.json()

        setProfileDetails(data.user_details)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getUserDetails()
  }, [id])

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <p>Loading...</p>
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://res.cloudinary.com/dm0dubp2s/image/upload/v1786622989/nnnnn_p2ar5a.png"
        alt="failure view"
        className="failure-image"
      />

      <p>Something went wrong. Please try again</p>

      <button type="button" className="retry-button" onClick={getUserDetails}>
        Try again
      </button>
    </div>
  )

  const renderProfile = () => (
    <Profile profileDetails={profileDetails} isMyProfile={false} />
  )

  return (
    <>
      <Header />

      <main className="user-details-container">
        {apiStatus === apiStatusConstants.inProgress && renderLoader()}

        {apiStatus === apiStatusConstants.failure && renderFailureView()}

        {apiStatus === apiStatusConstants.success && renderProfile()}
      </main>
    </>
  )
}

export default UserDetails
