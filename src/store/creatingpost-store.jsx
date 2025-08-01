import { createContext } from "react";
import { useReducer } from "react";

export const PostListContext = createContext({
  //initialize it for vs cde extensions
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

// take  msg and work accordingly
const postListReducer = (currPostList, action) => {
  let newPostList;

  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_POST") {
    // complete object
    newPostList = [action.payload, ...currPostList];
  }

  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(), //current time in milliseconds deta hai
        title: postTitle,
        body: postBody,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId: postId,
      },
    });
  };

  // ✅ Key-Value form mein return
  return (
    <PostListContext.Provider
      value={{
        // value in the form of object
        postList: postList,
        addPost: addPost,
        deletePost: deletePost,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;
