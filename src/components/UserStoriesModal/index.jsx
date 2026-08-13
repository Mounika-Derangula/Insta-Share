import Modal from 'react-modal'

import {customStyles} from '../constants/UIConstants'

import './index.css'

const UserStoriesModal = ({isOpen, selectedStory, closeModal}) => {
  if (!selectedStory) {
    return null
  }

  const {user_name, story_url} = selectedStory

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModal}
      style={customStyles}
      contentLabel="User Story"
      ariaHideApp={false}
    >
      <div className="story-modal-container">
        <button
          type="button"
          className="story-modal-close-button"
          onClick={closeModal}
        >
          ✕
        </button>

        <h1 className="story-modal-user-name">{user_name}</h1>

        <img src={story_url} alt="user story" className="story-modal-image" />
      </div>
    </Modal>
  )
}

export default UserStoriesModal
