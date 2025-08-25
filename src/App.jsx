
import { Routes,Route } from 'react-router-dom';
import './App.css'
import MenuItem from './components/Menu/MenuItem'
import Form from './components/HandleForm/Form';
import BlogList from './components/Blog/BlogList';
import BlogDetails from './components/Blog/BlogDetails';
import SearchBlog from './components/Blog/SearchBlog';
import AddBlog from './components/Blog/AddBlog';
import DeleteBlog from './components/Blog/DeleteBlog';
import Condition from './components/ConditionalRendering/Condition';
import Parent from './components/PropsPassing/Prop';

// import SearchBar from './components/Search/SearchBar';
// import SearchItem from './components/Search/SearchItem';






function App() {
  

  return (
    <>
     
      {/* <MenuItem/> */}
      {/* <Form/> */}

      {/* <Routes>
        <Route path='/' element={<SearchBar />} />
        <Route path='/fruit/:id' element={<SearchItem />} />
        
      </Routes> */}

      {/* <Routes>
        <Route path='/' element={<BlogList />} />
        <Route path='/blog/:id' element={<BlogDetails />} />
        <Route path='/search' element={<SearchBlog/>} />
        <Route path='/addBlog' element={<AddBlog/>} />
        <Route path='/deleteBlog' element={<DeleteBlog/>} />
     
      </Routes> */}


      {/* <Condition/> */}
     
     <Parent/>
      
    </>
  )
}

export default App
