import react from "react";
import { useContext } from "react";
import { PostListContext } from "../store/creatingpost-store";

const CreatePost = () => {
  const { addPost } = useContext(PostListContext);

  const userid = react.useRef(null);
  const posttitle = react.useRef(null);
  const postcontent = react.useRef(null);
  const reactions = react.useRef(null);
  const hashtags = react.useRef(null);

  const createpost = (event) => {
    event.preventDefault(); // form submit rokti hai

    const useridvalue = userid.current.value;
    const posttitlevalue = posttitle.current.value;
    const postcontentvalue = postcontent.current.value;
    const reactionsvalue = reactions.current.value;
    const hashtagsvalue = hashtags.current.value.split(" ");

    userid.current.value = "";
    posttitle.current.value = "";
    postcontent.current.value = "";
    reactions.current.value = "";
    hashtags.current.value = "";

    addPost(
      // addpost function ko call kar rahi jo kay context my para howa hy
      useridvalue,
      posttitlevalue,
      postcontentvalue,
      reactionsvalue,
      hashtagsvalue
    );
  };

  return (
    <div className="row">
      <div className="col">
        {" "}
        <form
          className="mt-3 ms-5 ps-5 "
          style={{ width: "70%" }}
          onSubmit={createpost}
        >
          <h1 className="mt-3 fw-bold text-center">Create Post</h1>
          <div className="mb-1">
            <label htmlFor="user-id" className="form-label fw-bold">
              User Id
            </label>
            <input
              type="text"
              className="form-control"
              id="user-id"
              aria-describedby="emailHelp"
              placeholder="Enter User Id"
              ref={userid}
            />
          </div>

          <div className="mb-1">
            <label htmlFor="post-title" className="form-label fw-bold">
              Post Title
            </label>
            <input
              type="text"
              className="form-control"
              id="post-title"
              aria-describedby="emailHelp"
              placeholder="Enter Post Title"
              ref={posttitle}
            />
          </div>

          <div className="mb-1">
            <label htmlFor="post-content" className="form-label fw-bold">
              Post Content
            </label>
            <textarea
              rows="3"
              type="text"
              className="form-control"
              id="post-content"
              aria-describedby="emailHelp"
              placeholder="Enter  something in detail"
              ref={postcontent}
            />
          </div>

          <div className="mb-1">
            <label htmlFor="reactions" className="form-label fw-bold">
              Enter Reactions(Number)
            </label>
            <input
              type="number"
              className="form-control"
              id="reactions"
              aria-describedby="emailHelp"
              placeholder="Enter number of reactions"
              ref={reactions}
            />
          </div>

          <div className="mb-1">
            <label htmlFor="hashtags" className="form-label fw-bold">
              Enter Hastags
            </label>
            <input
              type="text"
              className="form-control"
              id="hashtags"
              aria-describedby="emailHelp"
              placeholder="Enter hashtags with space"
              ref={hashtags}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary mt-2"
            style={{ width: "100%" }}
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};
export default CreatePost;
