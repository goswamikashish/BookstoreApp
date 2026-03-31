import React from 'react'
import list from "../assets/list.json"
import Cards from './Cards';
import { Link } from 'react-router-dom';
function Course() {
  console.log(list);
  return (
    <>
    <div>
    <div className="course-card">
      <h1>we're delighted to have you <span className='highlight'>Here! :)</span></h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat hic quibusdam iusto nisi odit magnam ea? 
        Hic maiores suscipit aperiam quibusdam fugit qui voluptas asperiores recusandae illum, repellat provident ratione!</p>
      <Link to="/">
      <button className='course-btn'>Back</button>
      </Link>
    </div>
    <div className='course'>
      {
        list.map((item)=>(
          <Cards key={item.id} item={item}/>
        ))
      }

    </div>
    </div>
    </>
  )
}

export default Course;
