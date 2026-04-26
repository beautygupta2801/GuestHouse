import { useState } from "react";
import Layout from "../components/Layout";

function BookingForm() {
  const [companions, setCompanions] = useState([""]);

  const addCompanion = () => {
    setCompanions([...companions, ""]);
  };

  const updateCompanion = (index, value) => {
    const updated = [...companions];
    updated[index] = value;
    setCompanions(updated);
  };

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
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Booking For
              </label>
              <select className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                <option>-- Select --</option>
                <option>Self</option>
                <option>Guest</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Mobile Number
              </label>
              <input
                type="text"
                placeholder="Enter your mobile number"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Type of Visit
              </label>
              <select className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                <option>Select Type of Visit</option>
                <option>Official</option>
                <option>Private</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Purpose of Visit
              </label>
              <input
                type="text"
                placeholder="Enter purpose of visit"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-5 shadow">
          <div className="mb-5 rounded-tl-[28px] rounded-tr-[28px] border-2 border-blue-500 px-4 py-3 text-center text-lg font-semibold text-blue-700">
            📋 Booking Details
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Guest House
              </label>
              <select className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                <option>-- Select Guest House --</option>
                <option>Main Guest House</option>
                <option>SAC Guest House</option>
                <option>Mega Hostel Guest House</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Number of Rooms Required
              </label>
              <select className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                <option>Select</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
              </select>
            </div>

            <div className="flex items-end">
              <button className="w-full rounded-md bg-red-500 px-4 py-2 font-medium text-white hover:bg-red-600">
                Check Availability
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Booking From Date
              </label>
              <input
                type="date"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Booking To Date
              </label>
              <input
                type="date"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          <div className="mt-4 rounded-md border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm text-yellow-800">
            ⚠️ Note: Check-in 12 PM, Check-out 11 AM.
          </div>
        </div>

        <div className="mt-5 rounded-xl border bg-white p-5 shadow">
          <div className="mb-5 rounded-tl-[28px] rounded-tr-[28px] border-2 border-blue-500 px-4 py-3 text-center text-lg font-semibold text-blue-700">
            👤 Visitor Details
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Salutation
              </label>
              <select className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                <option>Select</option>
                <option>Mr.</option>
                <option>Ms.</option>
                <option>Mrs.</option>
                <option>Dr.</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter visitor's full name"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Designation
              </label>
              <input
                type="text"
                placeholder="Enter visitor's designation"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              Organization / Address
            </label>
            <input
              type="text"
              placeholder="Enter organization or address"
              className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Mobile
              </label>
              <input
                type="text"
                placeholder="Enter visitor's mobile number"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter visitor's email ID"
                className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              Visitor&apos;s ID Proof (PDF only)
            </label>
            <input
              type="file"
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none"
            />
          </div>

          <div className="mt-5">
            <label className="block text-sm font-semibold text-slate-700">
              Companions (if any)
            </label>

            <div className="mt-3 space-y-3">
              {companions.map((companion, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-3 md:flex-row md:items-center"
                >
                  <span className="w-6 text-sm font-medium text-slate-700">
                    {index + 1}.
                  </span>
                  <input
                    type="text"
                    value={companion}
                    onChange={(e) => updateCompanion(index, e.target.value)}
                    placeholder="Companion Name"
                    className="flex-1 rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                  <button
                    type="button"
                    onClick={addCompanion}
                    className="rounded-md bg-sky-400 px-4 py-2 font-medium text-white hover:bg-sky-500"
                  >
                    Add More Companion
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-md border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm text-yellow-800">
            ⚠️ Note: Companion information should include adults only. Details of minors are not required.
          </div>
        </div>

        <div className="mt-6 text-center">
          <button className="rounded-md bg-blue-700 px-6 py-2 font-semibold text-white shadow hover:bg-blue-800">
            Submit Booking Request
          </button>
          <p className="mt-4 text-xs text-red-600">
            In case of any technical difficulty, kindly contact at webmaster@nitj.ac.in
          </p>
        </div>
      </div>
    </Layout>
  );
}

export default BookingForm;