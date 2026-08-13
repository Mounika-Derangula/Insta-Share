/*
import {Component} from 'react'
import Cookies from 'js-cookie'

import './index.css'

class Home extends Component {
  state = {
    storiesList: [],
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    this.getStories()
  }

  getStories = async () => {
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
        'https://apis.ccbp.in/insta-share/stories',
        options,
      )

      if (response.ok) {
        const data = await response.json()

        this.setState({
          storiesList: data.users_stories,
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

  render() {
    const {storiesList, isLoading, isError} = this.state

    if (isLoading) {
      return (
        <div className="home-container">
          <div className="loader-container" data-testid="loader">
            <p>Loading...</p>
          </div>
        </div>
      )
    }

    if (isError) {
      return (
        <div className="home-container">
          <div className="failure-view">
            <img
              src="https://assets.ccbp.in/frontend/react-js/insta-share/failure-view.png"
              alt="failure view"
              className="failure-image"
            />

            <p>Something went wrong. Please try again</p>

            <button
              type="button"
              className="retry-button"
              onClick={this.getStories}
            >
              Try again
            </button>
          </div>
        </div>
      )
    }

    return (
      <div className="home-container">
        <div className="stories-container">
          <h1>User Stories</h1>

          <div className="stories-list">
            {storiesList.map(eachStory => (
              <div className="story-item" key={eachStory.user_id}>
                <img
                  src={eachStory.story_url}
                  alt="user story"
                  className="story-image"
                />

                <p>{eachStory.user_name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
}

export default Home */

import {Component} from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'

import Header from '../Header'
import Post from '../Post'

import {reactSlickSettings} from '../../constants/UIConstants'
import apiStatusConstants from '../../constants/APIConstants'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

class Home extends Component {
  state = {
    storiesList: [],
    postsList: [],
    storiesApiStatus: apiStatusConstants.initial,
    postsApiStatus: apiStatusConstants.initial,
    searchInput: '',
    isSearchActive: false,
  }

  componentDidMount() {
    this.getStories()
    this.getPosts()
  }

  getAuthHeaders = () => {
    const jwtToken = Cookies.get('jwt_token')

    return {
      Authorization: `Bearer ${jwtToken}`,
    }
  }

  getStories = async () => {
    this.setState({
      storiesApiStatus: apiStatusConstants.inProgress,
    })

    try {
      const response = await fetch('https://apis.ccbp.in/insta-share/stories', {
        method: 'GET',
        headers: this.getAuthHeaders(),
      })

      if (response.ok) {
        const data = await response.json()

        this.setState({
          storiesList: data.users_stories,
          storiesApiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({
          storiesApiStatus: apiStatusConstants.failure,
        })
      }
    } catch (error) {
      this.setState({
        storiesApiStatus: apiStatusConstants.failure,
      })
    }
  }

  getPosts = async () => {
    this.setState({
      postsApiStatus: apiStatusConstants.inProgress,
      isSearchActive: false,
    })

    try {
      const response = await fetch('https://apis.ccbp.in/insta-share/posts', {
        method: 'GET',
        headers: this.getAuthHeaders(),
      })

      if (response.ok) {
        const data = await response.json()

        this.setState({
          postsList: data.posts,
          postsApiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({
          postsApiStatus: apiStatusConstants.failure,
        })
      }
    } catch (error) {
      this.setState({
        postsApiStatus: apiStatusConstants.failure,
      })
    }
  }

  searchPosts = async () => {
    const {searchInput} = this.state

    if (searchInput.trim() === '') {
      return
    }

    this.setState({
      postsApiStatus: apiStatusConstants.inProgress,
      isSearchActive: true,
    })

    try {
      const response = await fetch(
        `https://apis.ccbp.in/insta-share/posts?search=${encodeURIComponent(
          searchInput,
        )}`,
        {
          method: 'GET',
          headers: this.getAuthHeaders(),
        },
      )

      if (response.ok) {
        const data = await response.json()

        this.setState({
          postsList: data.posts,
          postsApiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({
          postsApiStatus: apiStatusConstants.failure,
        })
      }
    } catch (error) {
      this.setState({
        postsApiStatus: apiStatusConstants.failure,
      })
    }
  }

  onChangeSearchInput = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  renderStories = () => {
    const {storiesList, storiesApiStatus} = this.state

    if (storiesApiStatus === apiStatusConstants.inProgress) {
      return (
        <div className="loader-container" data-testid="loader">
          <p>Loading...</p>
        </div>
      )
    }

    if (storiesApiStatus === apiStatusConstants.failure) {
      return (
        <div className="failure-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/insta-share/failure-view.png"
            alt="failure view"
            className="failure-image"
          />

          <p>Something went wrong. Please try again</p>

          <button
            type="button"
            className="retry-button"
            onClick={this.getStories}
          >
            Try again
          </button>
        </div>
      )
    }

    return (
      <div className="stories-container">
        <h1>User Stories</h1>

        <Slider {...reactSlickSettings}>
          {storiesList.map(eachStory => (
            <ul className="story-slide-list" key={eachStory.user_id}>
              <li className="story-item">
                <img
                  src={eachStory.story_url}
                  alt="user story"
                  className="story-image"
                />

                <p>{eachStory.user_name}</p>
              </li>
            </ul>
          ))}
        </Slider>
      </div>
    )
  }

  renderPosts = () => {
    const {postsList, postsApiStatus, isSearchActive} = this.state

    if (postsApiStatus === apiStatusConstants.inProgress) {
      return (
        <div className="loader-container" data-testid="loader">
          <p>Loading...</p>
        </div>
      )
    }

    if (postsApiStatus === apiStatusConstants.failure) {
      return (
        <div className="failure-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/insta-share/failure-view.png"
            alt="failure view"
            className="failure-image"
          />

          <p>Something went wrong. Please try again</p>

          <button
            type="button"
            className="retry-button"
            onClick={isSearchActive ? this.searchPosts : this.getPosts}
          >
            Try again
          </button>
        </div>
      )
    }

    if (isSearchActive && postsList.length === 0) {
      return (
        <div className="search-not-found">
          <img
            src="https://res.cloudinary.com/dm0dubp2s/image/upload/v1786622483/Group_nu7woh.png"
            alt="search not found"
            className="search-not-found-image"
          />

          <h1>Search Not Found</h1>

          <p>Try different keyword or search again</p>
        </div>
      )
    }

    return (
      <div className="posts-container">
        {isSearchActive && (
          <h1 className="search-results-heading">Search Results</h1>
        )}

        <ul className="posts-list">
          {postsList.map(eachPost => (
            <li className="post-list-item" key={eachPost.post_id}>
              <Post postDetails={eachPost} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  render() {
    return (
      <>
        <Header
          searchInput={this.state.searchInput}
          onChangeSearchInput={this.onChangeSearchInput}
          onSearch={this.searchPosts}
        />

        <main className="home-container">
          {this.renderStories()}
          {this.renderPosts()}
        </main>
      </>
    )
  }
}

export default Home
