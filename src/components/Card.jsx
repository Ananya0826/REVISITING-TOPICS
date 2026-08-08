import React from 'react'

const Card = (props) => {
  console.log(props.user)
  return (
    <div className='mr-7 flex bg-white text-black inline-block p-6 rounded-lg '>
      <img className='h-32 w-32 rounded-full mb-3' src={props.profilePhoto} alt="" />
      <h1 className='text-2xl mb-4font-semibold'>{props.username}</h1>
      <h4 className='text-blue-900'>{props.profession}</h4>
      <h2>{props.city},{props.age}</h2>
      <button className='mt-4 bg-emerald-700 text-white py-2 px-4 rounded font-medium hover:bg-blue-600'>Add Friend</button>
    </div>
  )
}

export default Card
