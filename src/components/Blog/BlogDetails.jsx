import { useParams } from "react-router"
import blogs from "../../../data";


const BlogDetails = () => {

  const { id } = useParams();

  const blog = blogs.find((b)=> b.id ===parseInt(id))
  return (
    <div className="blog-details">
      <h3>{blog.title} :</h3>
      <p>{blog.desc }</p>
    </div>
  )
}

export default BlogDetails