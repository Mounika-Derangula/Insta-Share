import {useState} from 'react'
import {useNavigate} from 'react-router'
import Cookies from 'js-cookie'

import {BsHeart} from 'react-icons/bs'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'
import {FcLike} from 'react-icons/fc'

import './index.css'
const Post = props => {
  const {postDetails} = props

  const {
    post_id: postId,
    user_id: userId,
    user_name: userName,
    profile_pic: profilePic,
    post_details: postDetailsData,
    likes_count: initialLikesCount,
    comments,
    created_at: createdAt,
  } = postDetails

  const {image_url: imageUrl, caption} = postDetailsData

  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(initialLikesCount)

  const navigate = useNavigate()

  const onClickUsername = () => {
    navigate(`/users/${userId}`)
  }

  const onClickLike = async () => {
    const jwtToken = Cookies.get('jwt_token')

    try {
      await fetch(`https://apis.ccbp.in/insta-share/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          like_status: true,
        }),
      })

      setIsLiked(true)
      setLikesCount(prevCount => prevCount + 1)
    } catch (error) {
      console.log(error)
    }
  }

  const onClickUnlike = async () => {
    const jwtToken = Cookies.get('jwt_token')

    try {
      await fetch(`https://apis.ccbp.in/insta-share/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          like_status: false,
        }),
      })

      setIsLiked(false)
      setLikesCount(prevCount => prevCount - 1)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <article className="post-card">
      <div className="post-header">
        <button
          type="button"
          className="profile-button"
          onClick={onClickUsername}
        >
          <img
            src={profilePic}
            alt="post author profile"
            className="post-author-image"
          />

          <p className="post-username">{userName}</p>
        </button>
      </div>

      <img src={imageUrl} alt="post" className="post-image" />

      <div className="post-content">
        <div className="post-actions">
          {!isLiked ? (
            <button
              type="button"
              data-testid="likeIcon"
              className="action-button"
              onClick={onClickLike}
              aria-label="like"
            >
              <BsHeart />
            </button>
          ) : (
            <button
              type="button"
              data-testid="unLikeIcon"
              className="action-button"
              onClick={onClickUnlike}
              aria-label="unlike"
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

        <p className="likes-count">{likesCount} likes</p>

        <p className="post-caption">
          <span>{userName}</span> {caption}
        </p>

        <div className="comments-container">
          {comments.map(eachComment => (
            <p key={`${eachComment.user_id}-${eachComment.comment}`}>
              <span>{eachComment.user_name}</span> {eachComment.comment}
            </p>
          ))}
        </div>

        <p className="created-time">{createdAt}</p>
      </div>
    </article>
  )
}

export default Post
