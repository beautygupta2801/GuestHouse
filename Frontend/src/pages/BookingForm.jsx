import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/api";
import { getCurrentUser } from "../api/auth";

function BookingForm() {
  const user = getCurrentUser();

  const [guestHouses, setGuestHouses] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [formData, setFormData] = useState({
    mobile: "",
    visitType: "Official",
    purpose: "",
    guestHouseId: "",
    roomId: "",
    checkIn: "",
    checkOut: "",
  });

  const [companions, setCompanions] = useState([""]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function fetchGuestHouses() {
    try {
      const res = await API.get("/guesthouses");
      setGuestHouses(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchRooms(guestHouseId) {
    try {
      const res = await API.get(`/guesthouses/${guestHouseId}/rooms`);
      setRooms(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function handleSubmit() {
    try {
      const payload = {
        user: user._id,
        room: formData.roomId,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        purpose: formData.purpose,
        visitType: formData.visitType,
      };

      const res = await API.post("/bookings", payload);

      alert(res.data.message);

      setFormData({
        mobile: "",
        visitType: "Official",
        purpose: "",
        guestHouseId: "",
        roomId: "",
        checkIn: "",
        checkOut: "",
      });

      setRooms([]);
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  }

  const addCompanion = () => {
    setCompanions([...companions, ""]);
  };

  const updateCompanion = (index, value) => {
    const updated = [...companions];
    updated[index] = value;
    setCompanions(updated);
  };

  useEffect(() => {
    fetchGuestHouses();
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-5xl">
        <div className="rounded-md bg-blue-700 py-3 text-center text-white shadow">
          <h1 className="text-lg font-semibold">
            🏠 Guest House Booking Request
          </h1>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-5 shadow">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className="rounded-md border px-3 py-2"
            />

            <select
              name="visitType"
              value={formData.visitType}
              onChange={handleChange}
              className="rounded-md border px-3 py-2"
            >
              <option>Official</option>
              <option>Private</option>
              <option>Personal</option>
            </select>

            <input
              type="text"
              name="purpose"
              placeholder="Purpose of Visit"
              value={formData.purpose}
              onChange={handleChange}
              className="rounded-md border px-3 py-2"
            />
          </div>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-5 shadow">
          <div className="mb-5 rounded-tl-[28px] rounded-tr-[28px] border-2 border-blue-500 px-4 py-3 text-center text-lg font-semibold text-blue-700">
            📋 Booking Details
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <select
              name="guestHouseId"
              value={formData.guestHouseId}
              onChange={(e) => {
                handleChange(e);
                fetchRooms(e.target.value);
              }}
              className="rounded-md border px-3 py-2"
            >
              <option value="">Select Guest House</option>

              {guestHouses.map((house) => (
                <option key={house._id} value={house._id}>
                  {house.name}
                </option>
              ))}
            </select>

            <select
              name="roomId"
              value={formData.roomId}
              onChange={handleChange}
              className="rounded-md border px-3 py-2"
            >
              <option value="">Select Room</option>

              {rooms.map((room) => (
                <option key={room._id} value={room._id}>
                  Room {room.roomNumber} - ₹{room.pricePerDay}
                </option>
              ))}
            </select>

            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              className="rounded-md border px-3 py-2"
            />

            <input
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              className="rounded-md border px-3 py-2"
            />
          </div>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-5 shadow">
          <div className="mb-5 rounded-tl-[28px] rounded-tr-[28px] border-2 border-blue-500 px-4 py-3 text-center text-lg font-semibold text-blue-700">
            👥 Companions
          </div>

          <div className="space-y-3">
            {companions.map((companion, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={companion}
                  onChange={(e) =>
                    updateCompanion(index, e.target.value)
                  }
                  placeholder="Companion Name"
                  className="flex-1 rounded-md border px-3 py-2"
                />

                <button
                  type="button"
                  onClick={addCompanion}
                  className="rounded-md bg-sky-400 px-4 py-2 text-white"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={handleSubmit}
            className="rounded-md bg-blue-700 px-6 py-2 font-semibold text-white shadow hover:bg-blue-800"
          >
            Submit Booking Request
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default BookingForm;