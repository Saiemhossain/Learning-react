
import { Link } from 'react-router-dom';
import blogs from '../../../data'
import '../Blog/BlogList.css'

const BlogList = () => {
  return (
    <div className="blog-list">
      <h2>Show Your BlogList</h2>
      {blogs.map(blog => (
        <div key={blog.id} className="blog-area">
          <h3>
            <Link to={`blog/${blog.id}`}> {blog.title} </Link>
          </h3>
          <p>{blog.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default BlogList