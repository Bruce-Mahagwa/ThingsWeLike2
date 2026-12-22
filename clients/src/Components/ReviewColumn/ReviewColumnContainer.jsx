// files
import ReviewItem from "./ReviewItem";
import "./ReviewItem.css";
const ReviewColumContainer = () => {
  return (
    <article id = "reviewcolumn">
      <div className = "reviewcolumn-container">
        <ReviewItem />
      </div>
    </article>
  )
}
export default ReviewColumContainer;