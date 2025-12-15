import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import CreateBlog from "./CreateBlog";
import BlogList from "./BlogList";
import BlogDetails from "./BlogDetails";

function App() {
  const [blogs, setBlogs] = useState([]);

  return (
    <div style={{ padding: "20px" }}>
      <Routes>
        {/* Default page is CreateBlog */}
        <Route path="/" element={<CreateBlog setBlogs={setBlogs} />} />
        <Route path="/blogs" element={<BlogList blogs={blogs} />} />
        <Route path="/blogs/:id" element={<BlogDetails blogs={blogs} />} />
      </Routes>
    </div>
  );
}

export default App;