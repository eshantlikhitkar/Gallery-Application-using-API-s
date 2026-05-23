import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
      setUserData(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(function() {
    getData()
  }, [index])

  let printUserData = <h1 className='text-2xl font-semibold tracking-wider'>Loading...</h1>

  if (userData.length > 0) {
    printUserData = userData.map(function(elem, idx) {
      return (
        <div key={idx} className="w-44">
          <a href={elem.url} target="_blank" rel="noreferrer">
            <div className='h-44 w-44 overflow-hidden rounded-xl'>
              <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
            </div>
            <h2 className='font-bold text-lg mt-2 break-words'>{elem.author}</h2>
          </a>
        </div>
      )
    })
  }

  return (
    <div className='bg-black h-screen p-4 text-white flex flex-col justify-between'>
      <div className={`flex flex-wrap gap-4 py-2 justify-center max-w-6xl mx-auto w-full ${userData.length === 0 ? 'h-full items-center' : ''}`}>
        {printUserData}
      </div>

      <div className='flex justify-center gap-6 items-center p-4 bg-black w-full'>
        <button 
          style={{ opacity: index === 1 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}
          className='bg-amber-500 text-black text-sm cursor-pointer active:scale-95 px-5 py-2 font-bold rounded'
        >
          Prev
        </button>

        <h4 className='font-semibold'>Page {index}</h4>

        <button 
          onClick={() => {
            setIndex(index + 1)
            setUserData([])
          }}
          className='bg-amber-500 text-black text-sm cursor-pointer active:scale-95 px-5 py-2 font-bold rounded'
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App