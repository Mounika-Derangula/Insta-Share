import './index.css'

const CommentSection = ({comments = []}) => {
  if (comments.length === 0) {
    return null
  }

  return (
    <div className="comment-section">
      {comments.map(eachComment => (
        <div className="comment-item" key={eachComment.id}>
          <span className="comment-user">{eachComment.user_name}</span>

          <p className="comment-text">{eachComment.comment}</p>
        </div>
      ))}
    </div>
  )
}

export default CommentSection
