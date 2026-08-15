import React,{useEffect, useState} from 'react'
import axios from 'axios'
const App = () => {
  const [data, setData] = React.useState([])
  const getData=async()=>{
    const response=await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
    console.log(data);
  }
  useEffect(()=>{
    getData()
  },[])
  return (
    <div className='p-10'>
      
      <div className='p-5 mt-5 bg-gray-950 text-white'>
        {data.map(function(elem,idx){
          return <div key={idx} className='bg-gray-50 text-black flex-items-center justify-between px-7 py-6 w-full rounded-xl mb-3'>
            <img className='h-40' src={elem.download_url} alt="" />
            <h1>{elem.author}</h1>
          </div>
        })}
      </div>
    </div>
  )
}

export default App
