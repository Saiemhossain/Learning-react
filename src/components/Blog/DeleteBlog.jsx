
import '../Blog/BlogList.css'
import { useState } from "react"
import blogs from "../../../data"


const DeleteBlog = () => {

  const [blogItem, setBlogsItem] = useState(blogs);

  const handleDelete = (id) => {
    setBlogsItem(blogItem.filter((blog)=> blog.id !== id))
  }

  return (
    <div>
      {
        blogItem.map((blog) => (
          <div key={blog.id} className="delete-blog">
            <h3>{blog.title}</h3>
            <p>{blog.desc}</p>
            <button className='delete-btn' onClick={()=>handleDelete(blog.id)}>Delete Blog</button>
          </div>
        ))
      }
    </div>
  )
}

export default DeleteBlog