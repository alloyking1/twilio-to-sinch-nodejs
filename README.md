# Appointment Reminder App — Twilio to Sinch Migration

A simple Node.js appointment reminder application that sends SMS confirmations when a user submits an appointment.

This project serves as the starter application for the tutorial **Migrate from Twilio to Sinch: Move Your SMS App in Node.js**.

The original implementation uses Twilio to send SMS messages. The tutorial walks through migrating the SMS integration to Sinch's Conversation API while keeping the rest of the application intact.

## Features

- Submit appointment details through a simple web form.
- Generate an SMS confirmation message.
- Send SMS notifications using Twilio.
- Lightweight Node.js and Express backend.
- Plain HTML, CSS, and vanilla JavaScript frontend.

## Tech Stack

- Node.js
- Express
- Twilio Node.js SDK
- HTML
- CSS
- Vanilla JavaScript

## Project Structure

```text
appointment-reminder/
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── services/
│   └── sms.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Prerequisites

Before running the application, ensure you have:

- Node.js and npm installed.
- Git installed.
- A Twilio account.
- A Twilio phone number capable of sending SMS.
- A mobile phone number that can receive test messages.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/alloyking1/twilio-to-sinch-nodejs.git
cd YOUR_REPOSITORY
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Update it with your Twilio credentials:

```env
PORT=3000

TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

Keep your credentials private. Never commit your `.env` file to GitHub.

### 4. Start the application

For development:

```bash
npm run dev
```

Or run the application normally:

```bash
npm start
```

### 5. Test the application

Open:

```text
http://localhost:3000
```

Enter an appointment name, phone number, date, and time, then submit the form.

The application should send an SMS confirmation to the supplied phone number.

You can verify the message status in the Twilio Console under **Monitor → Logs → Messaging**.

## Migration to Sinch

The tutorial demonstrates how to replace the Twilio SMS integration with Sinch's Conversation API.

The migration focuses on:

- Configuring a Sinch Conversation API application.
- Installing the official Sinch Node.js SDK.
- Configuring Sinch credentials.
- Refactoring the SMS service.
- Testing SMS delivery through Sinch.

The appointment form, Express route, and appointment message-generation logic remain unchanged.

## Important

This project is a tutorial starter application. It is intentionally minimal and does not include a database, authentication, appointment management, or deployment configuration.
