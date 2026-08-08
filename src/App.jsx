import React from 'react'
import Card from './components/Card'

const App = () => {
  const users=[
  {
    "name": "Ananya Sharma",
    "city": "Delhi",
    "age": 22,
    "profession": "Software Developer",
    "profilePhoto": "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    "name": "Rahul Verma",
    "city": "Mumbai",
    "age": 25,
    "profession": "Data Analyst",
    "profilePhoto": "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    "name": "Priya Singh",
    "city": "Bengaluru",
    "age": 23,
    "profession": "UI/UX Designer",
    "profilePhoto": "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    "name": "Arjun Mehta",
    "city": "Pune",
    "age": 27,
    "profession": "Product Manager",
    "profilePhoto": "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    "name": "Neha Gupta",
    "city": "Hyderabad",
    "age": 24,
    "profession": "Frontend Developer",
    "profilePhoto": "https://randomuser.me/api/portraits/women/68.jpg"
  }
]
  return (
    <div className='p-10'>
      {users.map(function(elem,idx){
        return <Card key={idx} username={elem.name} age={elem.age} city={elem.city} profilePhoto={elem.profilePhoto} profession={elem.profession} />
      })}
    </div>
  )
}

export default App
