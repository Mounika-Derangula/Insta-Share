import './index.css'

const FailureView = ({onRetry}) => {
  return (
    <div className="failure-view">
      <img
        src="https://res.cloudinary.com/dm0dubp2s/image/upload/v1786622989/nnnnn_p2ar5a.png"
        alt="failure view"
        className="failure-image"
      />

      <p>Something went wrong. Please try again</p>

      <button type="button" className="retry-button" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}

export default FailureView
