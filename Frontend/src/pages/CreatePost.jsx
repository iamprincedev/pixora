import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();

  const formHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    axios
      .post("http://localhost:3000/create-post", formData)
      .then((res) => {
        console.log(res.data);
        alert("Post Created Successfully");

        e.target.reset();

        // optional: redirect to feed after post
        navigate("/feed");
      })
      .catch((err) => {
        console.log(err);
        alert("Error creating post");
      });
  };

  return (
    <section className="crate-post-section">
      <h1>Create Post</h1>

      <button onClick={() => navigate("/feed")}>Go to Feed</button>

      <form onSubmit={formHandler}>
        <input type="file" name="image" accept="image/*" />

        <input
          type="text"
          name="caption"
          placeholder="Enter Caption"
          required
        />

        <button type="submit">POST</button>
      </form>
    </section>
  );
};

export default CreatePost;
