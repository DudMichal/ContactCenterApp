# ContactApp

A contact management application built with Angular 21. Create, browse, search, and view contacts through a clean, animated UI with toast notifications.

## Features

- Two-step contact creation form (details + message)
- Real-time search with 500ms debounce
- Toast notifications with progress bar
- Animated header and page transitions
- Lazy-loaded routes

## Tech Stack

- Angular 21
- TypeScript 5.9
- RxJS 7.8
- Angular Signals for reactive state management

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
cd ContactApp
npm install
```

### Development

```bash
npm start
```

Navigate to `http://localhost:4200/`.


## Project Structure

```
src/app/
  components/
    header/         — Navigation header
    footer/         — Application footer
    toast/          — Toast notification system
  pages/
    contact-list/           — Contact list with search
    contact-detail/         — Single contact view
    contact-details-step/   — Step 1: name & email
    contact-message-step/   — Step 2: message
  services/
    contact.service.ts            — Contact CRUD
    contact-form-state.service.ts — Multi-step form state
    toast.service.ts              — Toast notifications
  models/
    contact.model.ts   — Contact interfaces
    toast.model.ts     — Toast interface
```

## Routes

| Path | Description |
|------|-------------|
| `/contacts` | Contact list |
| `/contacts/new/details` | New contact — step 1 |
| `/contacts/new/message` | New contact — step 2 |
| `/contacts/:id` | Contact details |
