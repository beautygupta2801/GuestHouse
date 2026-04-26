import Layout from "../components/Layout";

const bookingRequests = [
  {
    id: "BK101",
    guestName: "Beauty Kumari",
    mobile: "9876543210",
    visitType: "Official",
    guestHouse: "Main Guest House",
    rooms: 1,
    bookingFrom: "2026-04-20",
    bookingTo: "2026-04-22",
    purpose: "Institute Meeting",
    status: "pending",
    requestedOn: "2026-04-15",
  },
  {
    id: "BK102",
    guestName: "Riya Sharma",
    mobile: "9123456780",
    visitType: "Private",
    guestHouse: "SAC Guest House",
    rooms: 2,
    bookingFrom: "2026-04-25",
    bookingTo: "2026-04-27",
    purpose: "Family Visit",
    status: "approved",
    requestedOn: "2026-04-16",
  },
  {
    id: "BK103",
    guestName: "Arjun Mehta",
    mobile: "9988776655",
    visitType: "Official",
    guestHouse: "Mega Hostel Guest House",
    rooms: 1,
    bookingFrom: "2026-04-18",
    bookingTo: "2026-04-19",
    purpose: "Guest Lecture",
    status: "rejected",
    requestedOn: "2026-04-14",
  },
];

function getStatusBadge(status) {
  const base = "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

  switch (status) {
    case "pending":
      return <span className={`${base} bg-yellow-100 text-yellow-700`}>Pending</span>;
    case "approved":
      return <span className={`${base} bg-green-100 text-green-700`}>Approved</span>;
    case "rejected":
      return <span className={`${base} bg-red-100 text-red-700`}>Rejected</span>;
    case "paid":
      return <span className={`${base} bg-blue-100 text-blue-700`}>Paid</span>;
    case "completed":
      return <span className={`${base} bg-slate-200 text-slate-700`}>Completed</span>;
    default:
      return <span className={`${base} bg-slate-100 text-slate-700`}>{status}</span>;
  }
}

function AdminDashboard() {
  return (
    <Layout>
      <div className="mx-auto max-w-[1400px]">
        <div className="rounded-md bg-blue-700 py-3 text-center text-white shadow">
          <h1 className="text-lg font-semibold">🛠 Admin Dashboard</h1>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-4 shadow">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 className="text-lg font-semibold text-slate-800">
              Booking Requests
            </h2>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search by Booking ID / Name"
                className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Search
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-50 text-left text-blue-800">
                  <th className="border-b px-3 py-3 font-semibold">S.No</th>
                  <th className="border-b px-3 py-3 font-semibold">Booking ID</th>
                  <th className="border-b px-3 py-3 font-semibold">Guest Name</th>
                  <th className="border-b px-3 py-3 font-semibold">Mobile</th>
                  <th className="border-b px-3 py-3 font-semibold">Visit Type</th>
                  <th className="border-b px-3 py-3 font-semibold">Guest House</th>
                  <th className="border-b px-3 py-3 font-semibold">Rooms</th>
                  <th className="border-b px-3 py-3 font-semibold">From</th>
                  <th className="border-b px-3 py-3 font-semibold">To</th>
                  <th className="border-b px-3 py-3 font-semibold">Purpose</th>
                  <th className="border-b px-3 py-3 font-semibold">Requested On</th>
                  <th className="border-b px-3 py-3 font-semibold">Status</th>
                  <th className="border-b px-3 py-3 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {bookingRequests.length === 0 ? (
                  <tr>
                    <td
                      colSpan="13"
                      className="px-3 py-6 text-center text-sm text-slate-500"
                    >
                      No booking requests found.
                    </td>
                  </tr>
                ) : (
                  bookingRequests.map((booking, index) => (
                    <tr
                      key={booking.id}
                      className="border-b last:border-b-0 hover:bg-slate-50"
                    >
                      <td className="px-3 py-3">{index + 1}</td>
                      <td className="px-3 py-3 font-medium text-slate-700">
                        {booking.id}
                      </td>
                      <td className="px-3 py-3">{booking.guestName}</td>
                      <td className="px-3 py-3">{booking.mobile}</td>
                      <td className="px-3 py-3">{booking.visitType}</td>
                      <td className="px-3 py-3">{booking.guestHouse}</td>
                      <td className="px-3 py-3">{booking.rooms}</td>
                      <td className="px-3 py-3">{booking.bookingFrom}</td>
                      <td className="px-3 py-3">{booking.bookingTo}</td>
                      <td className="px-3 py-3">{booking.purpose}</td>
                      <td className="px-3 py-3">{booking.requestedOn}</td>
                      <td className="px-3 py-3">{getStatusBadge(booking.status)}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-2">
                          <button className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700">
                            Approve
                          </button>
                          <button className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">
                            Reject
                          </button>
                          <button className="rounded-md bg-slate-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700">
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Admin can review each request and update booking status based on room
            availability and visit details.
          </p>
        </div>
      </div>
    </Layout>
  );
}

export default AdminDashboard;