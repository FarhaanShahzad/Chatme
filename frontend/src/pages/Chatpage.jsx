import React, { useEffect, useState } from 'react'
import Sidebar from '../components/ChatSideBar'
// import axios from 'axios'

const Chatpage = () => {
  const [chats, setChats] = useState([])

//   const fetchChats = async () => {
//   try {
// const { data } = await axios.get('http://localhost:5000/data')
//     console.log('Fetched data:', data) 
//     setChats(data)
//   } catch (error) {
//     console.error('Failed to fetch chats:', error)
//   }
// }


//   useEffect(() => {
//     fetchChats()
//   }, [])

  return (
<div>
     <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-80 text-white p-6">
        <h1 className="text-2xl font-semibold text-gray-800"> {chats.map((chat) => (
        <div key={chat._id}>{chat.chatName}</div>
      ))}</h1>
      </div>
    </div>

    
      
     
    </div>
  )
}

export default Chatpage
