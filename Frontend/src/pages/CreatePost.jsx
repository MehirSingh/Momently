import React from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom"

export const CreatePost = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData(e.target);

      const res = await axios.post(
        "http://localhost:3000/create-posts",
        formData
      );

      console.log(res.data);
      alert("Post created successfully");
      e.target.reset();

      console.log("Before navigate");

      navigate("/feed");

      console.log("After navigate");

    } catch (err) {
      console.log(err);
      console.log(err.response?.data);
      alert("Error creating the post");
    }
  };
  return (
    <section className = 'create-post-section'>
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit} > 
          <input type= "file" name="image" accept="image/*"></input>
          <input type= "text" name="caption" required></input>
          <div className="button-container">
              <button type="submit">Submit</button>
          </div>
      </form>
    </section>
  )
}

export default CreatePost