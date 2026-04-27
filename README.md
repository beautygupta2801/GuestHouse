# Online Guest House Booking System

## Project Overview
The Online Guest House Booking System is a web-based application developed to simplify guest house room booking for visitors, alumni, and official guests.

It allows users to:
- Register/Login
- View guest houses
- Check room availability
- Book rooms
- Track booking status
- Make online payment

Admin can:
- Approve bookings
- Reject bookings
- Manage requests

---

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Payment Gateway
- Razorpay (Test Mode)

---

## Project Structure

```txt
Guest/
├── Frontend/
├── Backend/
```

---

## Installation Steps

### Clone Repository

```bash
git clone your-repo-link
```

---

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

---

### Backend Setup

```bash
cd Backend
npm install
npm run server
```

---

## Environment Variables

Create `.env` inside Backend:

```env
PORT=3000
MONGO_URI=your_mongodb_connection
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
```

---

## API Routes

### Auth

Register:

```txt
POST /api/auth/register
```

Login:

```txt
POST /api/auth/login
```

---

### Guest House

Get all guest houses:

```txt
GET /api/guesthouses
```

Get rooms:

```txt
GET /api/guesthouses/:guestHouseId/rooms
```

---

### Booking

Create booking:

```txt
POST /api/bookings
```

User bookings:

```txt
GET /api/bookings/user/:userId
```

Admin bookings:

```txt
GET /api/bookings/admin/all
```

Update status:

```txt
PATCH /api/bookings/:bookingId/status
```

---

### Payment

Create order:

```txt
POST /api/payments/create-order
```

Payment success:

```txt
PATCH /api/payments/success/:bookingId
```

---

## Booking Flow

```txt
Register/Login
↓
View Guest Houses
↓
Select Room
↓
Submit Booking
↓
Admin Approval
↓
Payment
↓
Booking Confirmed
```

---

## Features

- Authentication
- Role-based access
- Room booking
- Admin dashboard
- Razorpay integration
- Booking history

---

## Future Scope

- Email notification
- Booking cancellation
- Invoice generation
- Analytics dashboard

---

## Authors

- Your Name
- Team Member Name