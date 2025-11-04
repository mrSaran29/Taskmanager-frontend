import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useRef } from 'react'
import {v4 as uuidv4}from 'uuid'
import './style.css'


const App = () => {
     

  const [notes,setNotes]=useState([])
  
  const titleref=useRef('')
  const [toggle,setToggle]=useState(false)
  const findedId=useRef('')
  

const getData=async()=>{
  try {
    const data=await axios.get('https://taskmanager-backend-0jxd.onrender.com/home/note')
    setNotes(data.data.message)
    
  } catch (error) {
    console.log('error from getdata')

  }

}

const PostData=async()=>{
        try {
          const data={
            title:titleref.current.value
          }
          const addnote=await axios.post('https://taskmanager-backend-0jxd.onrender.com/home/addnote',data,{
            headers:{"Content-Type":"application/json"}
          })
        } catch (error) {
           console.log("error from post data")

        }
        
          getData()
          titleref.current.value=""
}
const editData=(cur)=>{
 
  findedId.current=cur._id

 titleref.current.value=cur.title

setToggle(!toggle)
}
const putData=async()=>{
   try {
    const data={
      title:titleref.current.value
    }
    
    const editnote=await axios.put(`https://taskmanager-backend-0jxd.onrender.com/home/updatenote/${findedId.current}`,data,{
      headers:{"Content-Type":"application/json"}
    })
    titleref.current.value=""
    getData()

    setToggle(!toggle)
   } catch (error) {
      console.log("error from put data")
   }
}
const deleteData=async(cur)=>{
    try {
      const deletenote=await axios.delete(`https://taskmanager-backend-0jxd.onrender.com/home/deletenote/${cur._id}`)
     
    } catch (error) {
       console.log('error from delete data')

    }
    getData()
}



useEffect(()=>{
  getData()
},[])

  return (
    <div className='main-container'>
     <div className='task-app'>
      <div className='input-style'>
        <h1 className='name'>NOTES-APP</h1>
        <textarea  className='input' placeholder='add new note' id=""  ref={ titleref}></textarea>
     {toggle?(<button className='input-but' onClick={putData}><img className='update-img' src="https://cdn-icons-png.flaticon.com/128/1688/1688988.png" alt="" /></button>):
     (<button  className='input-but'onClick={PostData}><img className='add-img' src="https://cdn-icons-png.flaticon.com/128/992/992482.png" alt="" /></button>)}
      </div>
      <div className='result-div'>
       {
        notes.map((cur,i)=>{
           return(
          
          <div className="note-item" key={i}>
  <span className="note-text">{cur.title}</span>
  <div className="note-actions">
    <button className='edit-but' onClick={() => editData(cur)}>
      <img className='edit-img' src='https://cdn-icons-png.flaticon.com/128/1828/1828911.png' alt='' />
    </button>
    <button className='del-but' onClick={() => deleteData(cur)}>
      <img className='del-img' src='https://cdn-icons-png.flaticon.com/128/10864/10864720.png' alt='' />
    </button>
  </div>
</div>
          
           )
        })
       }

        
      </div>
     </div>

    </div>
  )
}

export default App