import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/api";

function getStatusBadge(status) {
  const base = "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

  switch (status) {
    case "pending":
      return (
        <span className={`${base} bg-yellow-100 text-yellow-700`}>
          Pending
        </span>
      );
    case "approved":
      return (
        <span className={`${base} bg-green-100 text-green-700`}>
          Approved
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

function AdminDashboard() {
  const [bookingRequests, setBookingRequests] = useState([]);

  async function fetchBookings() {
    try {
      const res = await API.get("/bookings/admin/all");
      setBookingRequests(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function updateStatus(bookingId, status) {
    try {
      await API.patch(`/bookings/${bookingId}/status`, {
        status,
      });

      fetchBookings();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-[1400px]">
        <div className="rounded-md bg-blue-700 py-3 text-center text-white shadow">
          <h1 className="text-lg font-semibold">🛠 Admin Dashboard</h1>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-4 shadow">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-800">
              Booking Requests
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-50 text-left text-blue-800">
                  <th className="border-b px-3 py-3">S.No</th>
                  <th className="border-b px-3 py-3">Guest Name</th>
                  <th className="border-b px-3 py-3">Email</th>
                  <th className="border-b px-3 py-3">Guest House</th>
                  <th className="border-b px-3 py-3">Room</th>
                  <th className="border-b px-3 py-3">Visit Type</th>
                  <th className="border-b px-3 py-3">Purpose</th>
                  <th className="border-b px-3 py-3">Check In</th>
                  <th className="border-b px-3 py-3">Check Out</th>
                  <th className="border-b px-3 py-3">Status</th>
                  <th className="border-b px-3 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {bookingRequests.length === 0 ? (
                  <tr>
                    <td
                      colSpan="11"
                      className="px-3 py-6 text-center text-slate-500"
                    >
                      No booking requests found.
                    </td>
                  </tr>
                ) : (
                  bookingRequests.map((booking, index) => (
                    <tr
                      key={booking._id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="px-3 py-3">{index + 1}</td>
                      <td className="px-3 py-3">{booking.user?.name}</td>
                      <td className="px-3 py-3">{booking.user?.email}</td>
                      <td className="px-3 py-3">
                        {booking.room?.guestHouse?.name}
                      </td>
                      <td className="px-3 py-3">
                        {booking.room?.roomNumber}
                      </td>
                      <td className="px-3 py-3">{booking.visitType}</td>
                      <td className="px-3 py-3">{booking.purpose}</td>
                      <td className="px-3 py-3">
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </td>
                      <td className="px-3 py-3">
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </td>
                      <td className="px-3 py-3">
                        {getStatusBadge(booking.status)}
                      </td>

                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() =>
                              updateStatus(booking._id, "approved")
                            }
                            className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700"
                          >
                            Approve
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(booking._id, "rejected")
                            }
                            className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                          >
                            Reject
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
            Admin can review and update booking requests.
          </p>
        </div>
      </div>
    </Layout>
  );
}

export default AdminDashboard;