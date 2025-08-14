import { useState,useEffect } from "react";
import axios from 'axios'
import { useParams, useNavigate } from "react-router-dom";

const apiURL = import.meta.env.VITE_API_URL

const CreatePage=()=>{
    const [title,setTitle] = useState()
    const [price,setPrice]  = useState()
    const [date,setDate] = useState()
    const navigate = useNavigate()

    function handleCreate(e){
        e.preventDefault()
        const newEvent={'title':title,'price':price,'date':date}
        axios.post(apiURL,newEvent)
        .then(()=>{alert("add successfully")
            navigate('/')
        })
        .catch(err=>console.log(err))
    }
    return(
        <div className="container">
            <h2>Add new Event</h2>
            <form onSubmit={handleCreate} style={{maxWidth:"500px", margin:'auto'}}>
                <label className="form-label">Title: </label>
                <input name='title' type="text" value={title}  className="form-control mb-4" onChange={(e)=>setTitle(e.target.value)}/>
                <label className="form-label">Price: </label>
                <input name='price' type="number" value={price}  className="form-control mb-4" onChange={(e)=>setPrice(e.target.value)}/>
                <label className="form-label">Date: </label>
                <input name='date' type="date" value={date}  className="form-control mb-4" onChange={(e)=>setDate(e.target.value)}/>
                <button type='submit'>Add event</button>
            </form>
        </div>
    )
}

export default CreatePage