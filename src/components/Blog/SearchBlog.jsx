import { useState } from "react"
import blogs from "../../../data";
import { Search } from "lucide-react";


const SearchBlog = () => {

  const [search, setSearch] = useState('');
  const [filtering, setFiltering] = useState([]);


  const handleSearch = () => {
     const filterBlog = blogs.filter(blog =>
       blog.title.toLowerCase().includes(search.toLowerCase())
    );
    setFiltering(filterBlog)
  }



 

  return (
    <>
      <h1>Search your blog</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search your blog"
          onChange={e => setSearch(e.target.value)}
          value={search}
        />

        <Search size={25} color="black" onClick={handleSearch} />
      </div>

      <div>
        {search && filtering?.length > 0 ? (
          filtering.map(blog => (
            <div key={blog.id} className="search-item">
              <h2>{blog.title} :</h2>
              <p>{blog.desc}</p>
            </div>
          ))
        ) : (
          <h3> No Blog Found! </h3>
        )}
      </div>
    </>
  );
}

export default SearchBlog