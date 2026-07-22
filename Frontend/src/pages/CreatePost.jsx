import React from 'react'

export const CreatePost = () => {
  return (
    <section className = 'create-post-section'>
      <h1>Create Post</h1>
      <form>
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