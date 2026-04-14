import Layout from "../components/Layout";

function Home() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto">

        {/* 🔷 HEADER */}
        <div className="bg-blue-700 text-white text-center py-3 rounded-md shadow">
          <h1 className="text-lg font-semibold">
            🏠 NIT Jalandhar Guest House Portal
          </h1>
        </div>

        {/* 🔷 TAGLINE */}
        <p className="text-center mt-4 text-sm text-gray-700">
          Athithi Devo Bhava — Comfortable stays for Visitors, Alumni & Guests.
        </p>

        {/* 🔷 CARDS */}
        <div className="flex justify-center gap-6 mt-6 flex-wrap">

          {/* CARD 1 */}
          <div className="bg-white w-60 p-5 rounded-xl shadow border text-center">
            <h3 className="text-blue-700 font-bold text-lg">
              Main Guest House
            </h3>
            <p className="text-sm mt-2">Near Shopping Complex</p>
            <p className="mt-1 font-medium">8 Rooms</p>

            <p className="mt-3 text-blue-600 font-semibold">
              ₹800 per Day
            </p>
            <p className="text-xs text-gray-500">(for Official Guests)</p>

            <p className="mt-2 text-blue-600 font-semibold">
              ₹1000 per Day
            </p>
            <p className="text-xs text-gray-500">(for Private Guests)</p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white w-60 p-5 rounded-xl shadow border text-center">
            <h3 className="text-blue-700 font-bold text-lg">
              SAC Guest House
            </h3>
            <p className="text-sm mt-2">Student Activities Centre</p>
            <p className="mt-1 font-medium">6 Rooms</p>

            <p className="mt-3 text-blue-600 font-semibold">
              ₹600 per Day
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white w-60 p-5 rounded-xl shadow border text-center">
            <h3 className="text-blue-700 font-bold text-lg">
              Mega Hostel Guest House
            </h3>
            <p className="text-sm mt-2">Near Mega Boys Hostel</p>
            <p className="mt-1 font-medium">6 Rooms</p>

            <p className="mt-3 text-blue-600 font-semibold">
              ₹600 per Day
            </p>
          </div>

        </div>

        {/* 🔷 GUIDELINES */}
        <div className="bg-white mt-8 p-6 rounded-xl shadow border">
          <h3 className="font-semibold text-lg mb-3">
            Important Guidelines
          </h3>

          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
            <li>Check-in 12 PM, Check-out 11 AM.</li>
            <li>Bookings allowed up to 15 days in advance.</li>
            <li>Alcohol not allowed.</li>
            <li>
              Institute may cancel booking for official purposes. Payment will be refunded.
            </li>
            <li>
              All rooms are double-bed capacity. Plan accordingly.
            </li>
          </ul>
        </div>

      </div>
    </Layout>
  );
}

export default Home;