import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Feed = () => {
  const [posts, setposts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/posts")
      .then((res) => {
        console.log("API RESPONSE:", res.data);
        setposts(res.data.posts || res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <section className="post-feed">
      {/* Header */}
      <div className="feed-header">
        <h1 className="logo">Pixora</h1>

        <button className="create-btn" onClick={() => navigate("/")}>
          Create Post
        </button>
      </div>

      {/* Posts */}
      {posts && posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h2>No posts available</h2>
      )}
    </section>
  );
};

export default Feed;
