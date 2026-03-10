# WhatsApp Web Backend

A backend service for WhatsApp Web integration.

## Prerequisites

- Node.js (v20 or higher)
- npm
- Git

## Installation & Setup

1. Clone the repository:
```bash
git clone <https://github.com/AbdullahAlTowsif/whatsappweb-backend.git>
cd whatsappweb-backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start the development server:
```bash
npm run dev
```

## Running

- Development: `npm run dev`
- Production: `npm start`

## Project Structure

```
src/
├── config/
├── controllers/
├── middleware/
├── routes/
├── services/
├── sockets/
└── utils/
└── app.ts
└── server.ts
└── QR.html
└── .env
```

