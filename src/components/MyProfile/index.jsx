import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsGrid3X3} from 'react-icons/bs'

import Header from '../Header'

import './index.css'

class MyProfile extends Component {
  state = {
    profileData: null,
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    this.getMyProfile()
  }

  getMyProfile = async () => {
    this.setState({
      isLoading: true,
      isError: false,
    })

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(
        'https://apis.ccbp.in/insta-share/my-profile',
        options,
      )

      if (response.ok) {
        const data = await response.json()

        this.setState({
          profileData: data.profile,
          isLoading: false,
        })
      } else {
        this.setState({
          isLoading: false,
          isError: true,
        })
      }
    } catch (error) {
      this.setState({
        isLoading: false,
        isError: true,
      })
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <p>Loading...</p>
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://res.cloudinary.com/dm0dubp2s/image/upload/v1786622989/nnnnn_p2ar5a.png"
        alt="failure view"
        className="failure-image"
      />

      <h1>Something went wrong</h1>

      <button
        type="button"
        className="retry-button"
        onClick={this.getMyProfile}
      >
        Try again
      </button>
    </div>
  )

  renderProfile = () => {
    const {profileData} = this.state

    const {
      user_name: userName,
      profile_pic: profilePic,
      followers_count: followersCount,
      following_count: followingCount,
      user_bio: userBio,
      posts,
      posts_count: postsCount,
      stories,
    } = profileData

    return (
      <div className="profile-container">
        <div className="profile-top-section">
          <img src={profilePic} alt="my profile" className="profile-image" />

          <div className="profile-info">
            <h1 className="profile-name">{userName}</h1>

            <div className="profile-counts">
              <div>
                <p>{postsCount}</p>
                <span>Posts</span>
              </div>

              <div>
                <p>{followersCount}</p>
                <span>Followers</span>
              </div>

              <div>
                <p>{followingCount}</p>
                <span>Following</span>
              </div>
            </div>

            <p className="profile-bio">{userBio}</p>
          </div>
        </div>

        {stories.length > 0 && (
          <div className="profile-stories">
            {stories.map(eachStory => (
              <div className="profile-story" key={eachStory.id}>
                <img
                  src={eachStory.image}
                  alt="my story"
                  className="profile-story-image"
                />
              </div>
            ))}
          </div>
        )}

        <div className="posts-heading">
          <BsGrid3X3 />
          <h2>Posts</h2>
        </div>

        {posts.length > 0 ? (
          <div className="profile-posts">
            {posts.map(eachPost => (
              <img
                key={eachPost.id}
                src={eachPost.image}
                alt="my post"
                className="profile-post-image"
              />
            ))}
          </div>
        ) : (
          <div className="no-posts">
            <h2>No Posts</h2>
          </div>
        )}
      </div>
    )
  }

  render() {
    const {isLoading, isError, profileData} = this.state

    return (
      <>
        <Header />

        <main className="my-profile-page">
          {isLoading && this.renderLoader()}

          {!isLoading && isError && this.renderFailureView()}

          {!isLoading && !isError && profileData && this.renderProfile()}
        </main>
      </>
    )
  }
}

export default MyProfile
