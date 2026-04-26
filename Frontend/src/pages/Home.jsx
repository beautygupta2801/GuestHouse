import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/api";

function Home() {
  const [guestHouses, setGuestHouses] = useState([]);

  useEffect(() => {
    async function fetchGuestHouses() {
      try {
        const res = await API.get("/guesthouses");
        setGuestHouses(res.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchGuestHouses();
  }, []);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="bg-blue-700 text-white text-center py-3 rounded-md shadow">
          <h1 className="text-lg font-semibold">
            🏠 NIT Jalandhar Guest House Portal
          </h1>
        </div>

        <p className="text-center mt-4 text-sm text-gray-700">
          Athithi Devo Bhava — Comfortable stays for Visitors, Alumni & Guests.
        </p>

        <div className="flex justify-center gap-6 mt-6 flex-wrap">
          {guestHouses.length === 0 ? (
            <p className="text-sm text-gray-500">No guest houses found.</p>
          ) : (
            guestHouses.map((house) => (
              <div
                key={house._id}
                className="bg-white w-60 p-5 rounded-xl shadow border text-center"
              >
                <h3 className="text-blue-700 font-bold text-lg">
                  {house.name}
                </h3>

                <p className="text-sm mt-2">
                  {house.location}
                </p>

                <p className="mt-3 text-sm text-gray-600">
                  {house.description || "Guest house facility available."}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white mt-8 p-6 rounded-xl shadow border">
          <h3 className="font-semibold text-lg mb-3">Important Guidelines</h3>

          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
            <li>Check-in 12 PM, Check-out 11 AM.</li>
            <li>Bookings allowed up to 15 days in advance.</li>
            <li>Alcohol not allowed.</li>
            <li>
              Institute may cancel booking for official purposes. Payment will be refunded.
            </li>
            <li>All rooms are double-bed capacity. Plan accordingly.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}

export default Home;