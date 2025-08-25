import React from 'react'
import { useParams } from 'react-router';
import fruits from '../../../data';

const SearchItem = () => {

  const { id } = useParams();
  
  const fruit = fruits.find((item) => item.id ===parseInt(id))


  return (
    <div className='suggession-item'>
      <img src={fruit.img} alt="" />
      <h3> {fruit.name} </h3>
      <h4>{fruit.color}</h4>
      <p>{fruit.price}</p>
    </div>
  )
};

export default SearchItem