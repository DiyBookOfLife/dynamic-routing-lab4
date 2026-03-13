import { Link } from "react-router-dom"
import { posts } from "../data/posts"

export default function BlogIndex() {
  return (
    <div>
      <h1>Blog Posts</h1>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}