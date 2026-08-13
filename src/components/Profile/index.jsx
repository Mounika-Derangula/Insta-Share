import {BsGrid3X3} from 'react-icons/bs'
import {BiCamera} from 'react-icons/bi'

import './index.css'

const Profile = ({profileDetails, isMyProfile}) => {
  const {
    user_id,
    user_name,
    profile_pic,
    followers_count,
    following_count,
    user_bio,
    posts = [],
    posts_count,
    stories = [],
  } = profileDetails

  return (
    <div className="profile-container">
      <div className="profile-top-section">
        <img
          src={profile_pic}
          alt={isMyProfile ? 'my profile' : 'user profile'}
          className="profile-image"
        />

        <div className="profile-details">
          <h1 className="profile-name">{user_name}</h1>

          <p className="profile-user-id">{user_id}</p>

          <div className="profile-counts">
            <div className="count-item">
              <p>{posts_count !== undefined ? posts_count : posts.length}</p>
              <span>posts</span>
            </div>

            <div className="count-item">
              <p>{followers_count}</p>
              <span>followers</span>
            </div>

            <div className="count-item">
              <p>{following_count}</p>
              <span>following</span>
            </div>
          </div>

          <p className="profile-bio">{user_bio}</p>
        </div>
      </div>

      {stories.length > 0 && (
        <ul className="profile-stories">
          {stories.map(story => (
            <li
              className="profile-story-item"
              key={story.id || story.story_id || story.image}
            >
              <img
                src={story.image || story.story_url}
                alt={isMyProfile ? 'my story' : 'user story'}
                className="profile-story-image"
              />
            </li>
          ))}
        </ul>
      )}

      <div className="posts-heading">
        <BsGrid3X3 />
        <h2>Posts</h2>
      </div>

      {posts.length > 0 ? (
        <ul className="profile-posts">
          {posts.map(post => (
            <li
              className="profile-post-item"
              key={post.id || post.post_id || post.image}
            >
              <img
                src={post.image || post.image_url}
                alt={isMyProfile ? 'my post' : 'user post'}
                className="profile-post-image"
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="no-posts-container">
          <BiCamera className="no-posts-icon" />
          <h2>No Posts</h2>
        </div>
      )}
    </div>
  )
}

export default Profile
