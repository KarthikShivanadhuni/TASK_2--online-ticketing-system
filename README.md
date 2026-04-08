# Online Ticketing Support System Backend

This is a simple beginner-friendly backend project built with Node.js, Express.js, and MySQL.

## Folder Structure

```text
project-folder/
|-- config/
|   |-- db.js
|-- middleware/
|   |-- adminMiddleware.js
|-- public/
|   |-- js/
|   |   |-- common.js
|   |   |-- create-ticket.js
|   |   |-- dashboard.js
|   |   |-- login.js
|   |   |-- register.js
|   |   |-- view-tickets.js
|   |-- create-ticket.html
|   |-- dashboard.html
|   |-- login.html
|   |-- register.html
|   |-- styles.css
|   |-- view-tickets.html
|-- routes/
|   |-- authRoutes.js
|   |-- ticketRoutes.js
|-- sql/
|   |-- schema.sql
|-- .env.example
|-- package.json
|-- server.js
```

## Packages Used

- express
- mysql2
- dotenv
- bcryptjs

## How to Run

1. Install the packages:

```bash
npm install
```

2. Create a `.env` file and copy the values from `.env.example`.

3. Run the SQL file in MySQL:

```sql
SOURCE sql/schema.sql;
```

4. Start the server:

```bash
npm start
```

5. Open the frontend in your browser:

```text
http://localhost:5000/login.html
```

## Frontend Pages

- `register.html` for creating a user account
- `login.html` for logging in
- `dashboard.html` for the main menu after login
- `create-ticket.html` for sending a support ticket
- `view-tickets.html` for viewing tickets in table format

## API Endpoints

### 1. Register User

- Method: `POST`
- URL: `/api/auth/register`

Sample body:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

### 2. Login User

- Method: `POST`
- URL: `/api/auth/login`

Sample body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

### 3. Create Ticket

- Method: `POST`
- URL: `/api/tickets`

Sample body:

```json
{
  "user_id": 1,
  "subject": "Login issue",
  "description": "I cannot login to my account"
}
```

### 4. View Tickets

- Method: `GET`
- URL: `/api/tickets`

Optional query:

```text
/api/tickets?user_id=1
```

### 5. Update Ticket Status (Admin)

- Method: `PUT`
- URL: `/api/tickets/:id/status`
- Header: `x-admin-key: admin123`

Sample body:

```json
{
  "status": "Closed"
}
```

## Notes

- Passwords are stored in hashed form using `bcryptjs`.
- Admin access is kept simple by using an admin key in the request header.
- This project does not use MVC to keep it easier for beginners.
