import "./App.css";

import NavBar from "./components/NavBar";
import SideBar from "./components/SideBar";
import Footer from "./components/Footer";
import CreatePost from "./components/CreatePost";
import AllPost from "./components/AllPosts";
import { useState } from "react";
import PostListProvider from "./store/creatingpost-store";

function App() {
  const [clickedtab, setclickedtab] = useState("home");
  return (
    <PostListProvider>
      <div className="d-flex">
        <SideBar
          clickedtab={clickedtab}
          setclickedtab={setclickedtab}
        ></SideBar>
        <div style={{ width: "90%" }}>
          <NavBar
            clickedtab={clickedtab}
            setclickedtab={setclickedtab}
          ></NavBar>
          {clickedtab === "home" ? (
            <AllPost></AllPost>
          ) : (
            <CreatePost></CreatePost>
          )}

          <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
