import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";
import { rooms } from "../api/mockData";
function RoomDetails() {
  const { id } = useParams();
  const [room, setRoom] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // API.get(`/rooms/${id}`).then((res) => setRoom(res.data));
    const room = rooms.find((r) => r._id === id);
  },
   [id]);

  return (
    <div>
      <h2>{room.room_type}</h2>
      <p>Price: {room.price_per_day}</p>
      <p>Capacity: {room.capacity}</p>

      <button onClick={() => navigate(`/book/${id}`)}>
        Book Now
      </button>
    </div>
  );
}

export default RoomDetails;