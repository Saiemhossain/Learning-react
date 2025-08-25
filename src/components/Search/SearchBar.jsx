/* eslint-disable no-unused-vars */
import { Search } from 'lucide-react'
import '../Search/SearchBar.css'
import { useState } from 'react'
import fruits from '../../../data';
import { Link } from 'react-router-dom';

const SearchBar = () => {

  const [searchTerm, setSearchTerm] = useState('');

  const filterData = fruits.filter((fruit)=> fruit.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <>
      <div className="search-box">
        <input
          type="text"
          placeholder="search anything"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <Search size={24} color="black" />
      </div>

      <div>
        {searchTerm && filterData?.length > 0 ? (
          filterData.map(item => (
            <div>
              <Link to={`/fruit/${item.id}`} key={item.id}>
                <div className="suggession">
                  <p> {item.name} </p>
                  <img src={item.img} alt="" />
                </div>
              </Link>
            </div>
          ))
        ) : (
          <h3 className='not-found' >No fruit found!</h3>
        )}
      </div>
    </>
  );
}

export default SearchBar