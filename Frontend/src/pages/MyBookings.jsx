import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/api";
import { getCurrentUser } from "../api/auth";

function getStatusBadge(status) {
  const base = "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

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
  const base = "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

  switch (status) {
    case "paid":
      return (
        <span className={`${base} bg-green-100 text-green-700`}>
          Paid
        </span>
      );
    case "unpaid":
      return (
        <span className={`${base} bg-red-100 text-red-700`}>
          Unpaid
        </span>
      );
    default:
      return (
        <span className={`${base} bg-yellow-100 text-yellow-700`}>
          Pending
        </span>
      );
  }
}

function renderAction(booking) {
  if (
    booking.status === "approved" &&
    booking.paymentStatus === "unpaid"
  ) {
    return (
      <button className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
        Pay Now
      </button>
    );
  }

  if (booking.status === "pending") {
    return <span className="text-xs text-slate-500">Waiting</span>;
  }

  if (booking.status === "rejected") {
    return <span className="text-xs text-red-600">Closed</span>;
  }

  return <span className="text-xs text-slate-500">—</span>;
}

function MyBookings() {
  const user = getCurrentUser();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const res = await API.get(`/bookings/user/${user._id}`);
        setBookings(res.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchBookings();
  }, [user]);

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
                  <th className="border-b px-3 py-3">S.No</th>
                  <th className="border-b px-3 py-3">Fee Status</th>
                  <th className="border-b px-3 py-3">Action</th>
                  <th className="border-b px-3 py-3">Current Status</th>
                  <th className="border-b px-3 py-3">Visit Type</th>
                  <th className="border-b px-3 py-3">Booking From</th>
                  <th className="border-b px-3 py-3">Booking To</th>
                  <th className="border-b px-3 py-3">Guest House</th>
                  <th className="border-b px-3 py-3">Room</th>
                  <th className="border-b px-3 py-3">Purpose</th>
                </tr>
              </thead>

              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-3 py-6 text-center text-sm text-slate-500"
                    >
                      No booking requests found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking, index) => (
                    <tr
                      key={booking._id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="px-3 py-3">{index + 1}</td>

                      <td className="px-3 py-3">
                        {getFeeBadge(booking.paymentStatus)}
                      </td>

                      <td className="px-3 py-3">
                        {renderAction(booking)}
                      </td>

                      <td className="px-3 py-3">
                        {getStatusBadge(booking.status)}
                      </td>

                      <td className="px-3 py-3">
                        {booking.visitType}
                      </td>

                      <td className="px-3 py-3">
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </td>

                      <td className="px-3 py-3">
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </td>

                      <td className="px-3 py-3">
                        {booking.room?.guestHouse?.name}
                      </td>

                      <td className="px-3 py-3">
                        {booking.room?.roomNumber}
                      </td>

                      <td className="px-3 py-3">
                        {booking.purpose}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            <span className="font-semibold">Note:</span> The booking request
            will be confirmed only after successful payment.
          </p>
        </div>
      </div>
    </Layout>
  );
}

export default MyBookings;