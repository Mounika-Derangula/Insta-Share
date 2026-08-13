import {Component} from 'react'
import Cookies from 'js-cookie'

import Post from '../Post'

import './index.css'

class PostsList extends Component {
  state = {
    postsList: [],
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    this.getPosts()
  }

  getPosts = async () => {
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
        'https://apis.ccbp.in/insta-share/posts',
        options,
      )

      if (response.ok) {
        const data = await response.json()

        this.setState({
          postsList: data.posts,
          isLoading: false,
          isError: false,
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
    <div className="posts-loader-container" data-testid="loader">
      <p>Loading...</p>
    </div>
  )

  renderFailureView = () => (
    <div className="posts-failure-view">
      <img
        src="https://res.cloudinary.com/dm0dubp2s/image/upload/v1786622989/nnnnn_p2ar5a.png"
        alt="failure view"
        className="posts-failure-image"
      />

      <p>Something went wrong. Please try again</p>

      <button
        type="button"
        className="posts-retry-button"
        onClick={this.getPosts}
      >
        Try again
      </button>
    </div>
  )

  renderPosts = () => {
    const {postsList} = this.state

    return (
      <div className="posts-list">
        {postsList.map(eachPost => (
          <Post key={eachPost.post_id} postDetails={eachPost} />
        ))}
      </div>
    )
  }

  render() {
    const {isLoading, isError} = this.state

    return (
      <section className="posts-section">
        {isLoading && this.renderLoader()}

        {!isLoading && isError && this.renderFailureView()}

        {!isLoading && !isError && this.renderPosts()}
      </section>
    )
  }
}

export default PostsList
