import './index.css'

const UserStory = ({storyDetails, onClickStory}) => {
  const {user_id, user_name, story_url} = storyDetails

  const onClick = () => {
    onClickStory(storyDetails)
  }

  return (
    <div className="user-story-item">
      <button type="button" className="user-story-button" onClick={onClick}>
        <img src={story_url} alt="user story" className="user-story-image" />
      </button>

      <p className="user-story-name">{user_name}</p>
    </div>
  )
}

export default UserStory
