import Slider from 'react-slick'

import UserStory from '../UserStory'
import {reactSlickSettings} from '../constants/UIConstants'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

const UserStories = ({storiesList, onClickStory}) => {
  return (
    <ul className="user-stories-list">
      <Slider {...reactSlickSettings}>
        {storiesList.map(eachStory => (
          <li key={eachStory.user_id} className="user-story-list-item">
            <UserStory storyDetails={eachStory} onClickStory={onClickStory} />
          </li>
        ))}
      </Slider>
    </ul>
  )
}

export default UserStories
