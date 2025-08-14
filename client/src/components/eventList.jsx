import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const apiURL = import.meta.env.VITE_API_URL;

const Card = ({ event,handleDelete }) => {
    
  return (
    <div className="card " style={{ maxWidth: "20rem"}}>
      <div className="card-body text-center">
        <h3 className="card-title">{event.title}</h3>
        <p className="card-text">{event.price}</p>
        <p className="card-text">{event.date}</p>
        <Link to={`/edit/${event._id}`} className="btn btn-primary me-2">Edit</Link>
        <button onClick={()=>handleDelete(event._id)} className="btn btn-danger">Delete</button>
      </div>
    </div>
  );
};

const EventList = () => {
  const [events, setEvents] = useState([]);
  useEffect(() => {
    axios
      .get(apiURL)
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));
  }, []);
  function handleDelete(id){
    axios.delete(`${apiURL}/${id}`)
    .then(()=>{alert("Delete successfully")
        setEvents(events.filter(e=>e._id!=id))
    })
    .catch(err=>console.log(err))
}
  return (
    <div>
      <h2>Event List</h2>
      <div className="container cards">
      {events.map((e) => (
        <Card key={e._id} event={e} handleDelete={handleDelete}/>
      ))}
      </div>
    </div>
  );
};

export default EventList;
