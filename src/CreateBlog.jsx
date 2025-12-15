import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBlog({ setBlogs }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!title || !body) return alert("Fill all fields");

    setBlogs(prev => [...prev, { id: Date.now(), title, body }]);
    navigate("/blogs"); // go to blog list after creating
  };

  return (
    <div>
      <h2>Create Blog</h2>
      <div>
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>
      <div>
        <textarea
          placeholder="Body"
          value={body}
          onChange={e => setBody(e.target.value)}
        />
      </div>
      <button onClick={handleSubmit}>Add Blog</button>
    </div>
  );
}

export default CreateBlog;