import React from "react";
import { useParams, Link } from "react-router-dom";

function BlogDetails({ blogs }) {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === Number(id));

  if (!blog) return <p>Blog not found</p>;

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>{blog.body}</p>
      <Link to="/">Back to list</Link>
    </div>
  );
}

export default BlogDetails;