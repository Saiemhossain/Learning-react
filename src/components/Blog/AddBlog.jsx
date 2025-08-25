/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import blogs from '../../../data';

const AddBlog = () => {
  const [blogItem, setBlogItem] = useState(blogs);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState(''); 

  const handleBlog = () => {
    if (title.trim() === '' || desc.trim() === '') return;
    const newBlogs = { id: Date.now(), title, desc };
    setBlogItem([...blogItem, newBlogs]); 
    setTitle('');
    setDesc('');
  };

  return (
    <>
      <div className="blog-add">
        <h1>Add Your Blogs</h1>
        <input
          type="text"
          value={title}
          placeholder="add your title"
          onChange={e => setTitle(e.target.value)}
        />
        <br />
        <textarea
          value={desc}
          placeholder="add your description"
          onChange={e => setDesc(e.target.value)}
        ></textarea>

        <button type="button" onClick={handleBlog}>
          Add
        </button>
      </div>

      <div>
        {blogItem.map(blog => (
          <div key={blog.id} className="blog-item">
            <h4>{blog.title} : </h4>
            <p>{blog.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default AddBlog;
