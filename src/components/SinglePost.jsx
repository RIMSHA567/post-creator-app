const SinglePost = ({ post }) => {
  return (
    <div className="row">
      <div className="col col-md-6 ">
        <div
          className="card mt-5 ms-5 ps-1 pt-2 bg-primary"
          // style={{ width: "28rem" }}
        >
          <h4 className="text-white">{post.title}</h4>

          <p className="card-text bg-secondary p-3 m-1 text-white">
            {post.body}
          </p>
          <a href="#" className="btn btn-success m-1">
            <span>{`Total Reactions on post : ${post.reactions}`}</span>
          </a>
          <div>
            {post.tags.map((tag) => (
              <span key={tag} className="badge bg-secondary m-2 p-2">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default SinglePost;
