# Finance Management Backend API

Finance Management API built with Node.js and Appwrite.

## Features
- Create and list invoices
- Auto VAT calculation
- Mark invoice as paid
- Revenue summary
- Email notifications via Appwrite Messaging

## Setup
1. Clone this repo
2. Run `npm install`
3. Copy `.env.example` to `.env`
4. Set up Appwrite database/collections
5. Run with `npm run dev`

Endpoints:
- POST `/api/invoices`
- PATCH `/api/invoices/:id/mark-paid`
- GET `/api/summary`
