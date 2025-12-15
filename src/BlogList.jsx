import React from "react";
import { Link } from "react-router-dom";

function BlogList({ blogs }) {
  return (
    <div>
      <h2>Blog List</h2>
      {blogs.length === 0 ? (
        <p>No blogs yet. Add one!</p>
      ) : (
        blogs.map(blog => (
          <div key={blog.id} style={{ marginBottom: "10px" }}>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
          </div>
        ))
      )}
    </div>
  );
}

export default BlogList;