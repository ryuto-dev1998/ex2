import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const apiURL = import.meta.env.VITE_API_URL;

const UpdatePage = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`${apiURL}/${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setPrice(res.data.price);
        setDate(res.data.date);
      })
      .catch((err) => console.log(err));
  },[]);
  function handleUpdate(e) {
    e.preventDefault();
    const editEvent = { title: title, price: price, date: date };
    axios
      .put(`${apiURL}/${id}`, editEvent)
      .then(() => {
        alert("update successfully");
        navigate("/");
      })
      .catch((err) => console.log(err));
  }
  return (
    <div className="container">
      <h2>Add new Event</h2>
      <form
        onSubmit={handleUpdate}
        style={{ maxWidth: "500px", margin: "auto" }}>
        <label className="form-label">Title: </label>
        <input
          name="title"
          type="text"
          value={title}
          className="form-control mb-4"
          onChange={(e) => setTitle(e.target.value)}
        />
        <label className="form-label">Price: </label>
        <input
          name="price"
          type="number"
          value={price}
          className="form-control mb-4"
          onChange={(e) => setPrice(e.target.value)}
        />
        <label className="form-label">Date: </label>
        <input
          name="date"
          type="date"
          value={date}
          className="form-control mb-4"
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">Update event</button>
      </form>
    </div>
  );
};

export default UpdatePage;
