import Layout from "../components/Layout";

const bookings = [
  {
    id: "BK101",
    feeStatus: "Unpaid",
    currentStatus: "approved",
    visitType: "Official",
    bookingFrom: "2026-04-20",
    bookingTo: "2026-04-22",
    days: 2,
    guestHouse: "Main Guest House",
    rooms: 1,
    requestedOn: "2026-04-15",
    purpose: "Institute Meeting",
  },
  {
    id: "BK102",
    feeStatus: "Pending",
    currentStatus: "pending",
    visitType: "Private",
    bookingFrom: "2026-04-25",
    bookingTo: "2026-04-27",
    days: 2,
    guestHouse: "SAC Guest House",
    rooms: 1,
    requestedOn: "2026-04-16",
    purpose: "Family Visit",
  },
  {
    id: "BK103",
    feeStatus: "N/A",
    currentStatus: "rejected",
    visitType: "Official",
    bookingFrom: "2026-04-18",
    bookingTo: "2026-04-19",
    days: 1,
    guestHouse: "Mega Hostel Guest House",
    rooms: 1,
    requestedOn: "2026-04-14",
    purpose: "Guest Lecture",
  },
];

function getStatusBadge(status) {
  const base =
    "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

  switch (status) {
    case "approved":
      return (
        <span className={`${base} bg-green-100 text-green-700`}>
          Approved
        </span>
      );
    case "pending":
      return (
        <span className={`${base} bg-yellow-100 text-yellow-700`}>
          Pending
        </span>
      );
    case "rejected":
      return (
        <span className={`${base} bg-red-100 text-red-700`}>
          Rejected
        </span>
      );
    case "paid":
      return (
        <span className={`${base} bg-blue-100 text-blue-700`}>
          Paid
        </span>
      );
    case "completed":
      return (
        <span className={`${base} bg-slate-200 text-slate-700`}>
          Completed
        </span>
      );
    default:
      return (
        <span className={`${base} bg-slate-100 text-slate-700`}>
          {status}
        </span>
      );
  }
}

function getFeeBadge(status) {
  const base =
    "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

  switch (status) {
    case "Paid":
      return (
        <span className={`${base} bg-green-100 text-green-700`}>
          Paid
        </span>
      );
    case "Unpaid":
      return (
        <span className={`${base} bg-red-100 text-red-700`}>
          Unpaid
        </span>
      );
    case "Pending":
      return (
        <span className={`${base} bg-yellow-100 text-yellow-700`}>
          Pending
        </span>
      );
    default:
      return (
        <span className={`${base} bg-slate-100 text-slate-700`}>
          {status}
        </span>
      );
  }
}

function renderAction(booking) {
  if (booking.currentStatus === "approved" && booking.feeStatus === "Unpaid") {
    return (
      <button className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
        Pay Now
      </button>
    );
  }

  if (booking.currentStatus === "pending") {
    return <span className="text-xs text-slate-500">Waiting</span>;
  }

  if (booking.currentStatus === "rejected") {
    return <span className="text-xs text-red-600">Closed</span>;
  }

  return <span className="text-xs text-slate-500">—</span>;
}

function MyBookings() {
  return (
    <Layout>
      <div className="mx-auto max-w-[1400px]">
        <div className="rounded-md bg-blue-700 py-3 text-center text-white shadow">
          <h1 className="text-lg font-semibold">📄 My Booking Requests</h1>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-4 shadow">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-50 text-left text-blue-800">
                  <th className="border-b px-3 py-3 font-semibold">S.No</th>
                  <th className="border-b px-3 py-3 font-semibold">Fee Status</th>
                  <th className="border-b px-3 py-3 font-semibold">Action</th>
                  <th className="border-b px-3 py-3 font-semibold">Booking ID</th>
                  <th className="border-b px-3 py-3 font-semibold">Current Status</th>
                  <th className="border-b px-3 py-3 font-semibold">Visit Type</th>
                  <th className="border-b px-3 py-3 font-semibold">Booking From</th>
                  <th className="border-b px-3 py-3 font-semibold">Booking To</th>
                  <th className="border-b px-3 py-3 font-semibold">No. of Days</th>
                  <th className="border-b px-3 py-3 font-semibold">Guest House</th>
                  <th className="border-b px-3 py-3 font-semibold">No. of Rooms</th>
                  <th className="border-b px-3 py-3 font-semibold">Requested On</th>
                  <th className="border-b px-3 py-3 font-semibold">Purpose</th>
                </tr>
              </thead>

              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan="13"
                      className="px-3 py-6 text-center text-sm text-slate-500"
                    >
                      No booking requests found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking, index) => (
                    <tr
                      key={booking.id}
                      className="border-b last:border-b-0 hover:bg-slate-50"
                    >
                      <td className="px-3 py-3">{index + 1}</td>
                      <td className="px-3 py-3">{getFeeBadge(booking.feeStatus)}</td>
                      <td className="px-3 py-3">{renderAction(booking)}</td>
                      <td className="px-3 py-3 font-medium text-slate-700">
                        {booking.id}
                      </td>
                      <td className="px-3 py-3">
                        {getStatusBadge(booking.currentStatus)}
                      </td>
                      <td className="px-3 py-3">{booking.visitType}</td>
                      <td className="px-3 py-3">{booking.bookingFrom}</td>
                      <td className="px-3 py-3">{booking.bookingTo}</td>
                      <td className="px-3 py-3">{booking.days}</td>
                      <td className="px-3 py-3">{booking.guestHouse}</td>
                      <td className="px-3 py-3">{booking.rooms}</td>
                      <td className="px-3 py-3">{booking.requestedOn}</td>
                      <td className="px-3 py-3">{booking.purpose}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            <span className="font-semibold">Note:</span> The booking request will
            be confirmed only upon successful payment of the applicable charges.
          </p>
        </div>
      </div>
    </Layout>
  );
}

export default MyBookings;