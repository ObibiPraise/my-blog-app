// MyBlogs.jsx
import { Link } from "react-router-dom";

function MyBlogs({ posts, currentUser, onDeletePost }) {
  // Filter posts to only show those created by the current user
  const myPosts = posts.filter((post) => post.author === currentUser);

  return (
    <div className="my-blogs-container">
      <h2>My Published Blogs ({myPosts.length})</h2>

      {myPosts.length === 0 ? (
        <div className="empty-state">
          <p>You haven't written any blogs yet.</p>
          <Link to="/create" className="create-btn">
            Write Your First Post
          </Link>
        </div>
      ) : (
        <div className="posts-grid">
          {myPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <h3>{post.title}</h3>
              <p className="meta">Published on {post.date}</p>
              <p className="excerpt">{post.body.substring(0, 120)}...</p>

              <div className="card-actions">
                <Link to={`/blog/${post.id}`} className="read-btn">
                  Read
                </Link>
                <button
                  onClick={() => onDeletePost(post.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBlogs;
