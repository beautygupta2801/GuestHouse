import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import API from "../api/api";

function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    async function fetchRooms() {
      try {
        const res = await API.get(`/guesthouses/${id}/rooms`);
        setRooms(res.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchRooms();
  }, [id]);

  return (
    <Layout>
      <div className="mx-auto max-w-5xl">
        <div className="rounded-md bg-blue-700 py-3 text-center text-white shadow">
          <h1 className="text-lg font-semibold">Available Rooms</h1>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {rooms.map((room) => (
            <div key={room._id} className="rounded-xl border bg-white p-5 shadow">
              <h2 className="font-bold text-blue-700">
                Room {room.roomNumber}
              </h2>

              <p className="mt-2 text-sm">Type: {room.roomType}</p>
              <p className="text-sm">Price: ₹{room.pricePerDay}</p>
              <p className="text-sm">Capacity: {room.capacity}</p>

              <button
                onClick={() => navigate("/book")}
                className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default RoomDetails;