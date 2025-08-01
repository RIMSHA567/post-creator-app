import SinglePost from "./SinglePost";
import { useContext } from "react";
import { PostListContext } from "../store/creatingpost-store";

const AllPost = () => {
  const { postList } = useContext(PostListContext);

  return (
    <div style={{ minHeight: "500px" }}>
      {postList.map((post) => (
        <SinglePost key={post.id} post={post} />
      ))}
    </div>
  );
};
export default AllPost;
