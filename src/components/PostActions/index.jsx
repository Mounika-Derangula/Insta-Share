import {useState} from 'react'
import Cookies from 'js-cookie'
import {BsHeart} from 'react-icons/bs'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'
import {FcLike} from 'react-icons/fc'

import './index.css'

const PostActions = ({postId, initialLikesCount}) => {
  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(initialLikesCount)

  const updateLikeStatus = async likeStatus => {
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        like_status: likeStatus,
      }),
    }

    try {
      const response = await fetch(
        `https://apis.ccbp.in/insta-share/posts/${postId}/like`,
        options,
      )

      if (response.ok) {
        setIsLiked(likeStatus)

        setLikesCount(prevCount => (likeStatus ? prevCount + 1 : prevCount - 1))
      }
    } catch (error) {}
  }

  const onClickLike = () => {
    updateLikeStatus(true)
  }

  const onClickUnlike = () => {
    updateLikeStatus(false)
  }

  return (
    <div className="post-actions-container">
      <div className="post-action-buttons">
        {!isLiked ? (
          <button
            type="button"
            className="action-button"
            data-testid="likeIcon"
            onClick={onClickLike}
          >
            <BsHeart />
          </button>
        ) : (
          <button
            type="button"
            className="action-button"
            data-testid="unLikeIcon"
            onClick={onClickUnlike}
          >
            <FcLike />
          </button>
        )}

        <button type="button" className="action-button" aria-label="comment">
          <FaRegComment />
        </button>

        <button type="button" className="action-button" aria-label="share">
          <BiShareAlt />
        </button>
      </div>

      <p className="likes-count">
        {likesCount} {likesCount === 1 ? 'Like' : 'Likes'}
      </p>
    </div>
  )
}

export default PostActions
