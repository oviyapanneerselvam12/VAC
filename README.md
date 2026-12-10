
A complete, responsive campus event portal built with **only HTML, CSS and Vanilla JavaScript**. No frameworks, no build step, no backend. Data is saved in the browser with LocalStorage.


| # | Feature | Where |
|---|---------|-------|
| 1 | Home page with navbar, hero and featured events | `index.html` |
| 2 | Events page with 12 event cards | `events.html` |
| 3 | Search events by name | `events.html` |
| 4 | Filter by Technical, Cultural, Sports, Workshop | `events.html` (also via `events.html?category=Sports`) |
| 5 | Sort events by date (earliest / latest first) | `events.html` |
| 6 | View Details opens the selected event | `event-details.html?id=N` |
| 7 | Details show image, description, date, time, venue, organizer, available seats | `event-details.html` |
| 8 | Register Now opens a separate registration form | `register.html?id=N` |
| 9 | Form: name, email, phone, college, department | `register.html` |
| 10 | Validation and duplicate-registration prevention | `script.js` |
| 11 | My Registrations page | `my-registrations.html` |
| 12 | Cancel registration (with confirmation dialog) | `my-registrations.html` |
| 13 | Seats update after registering and cancelling | `script.js` |
| 14 | Data persisted in LocalStorage | key `campusvibe_registrations_v1` |
| 15 | Responsive mobile navigation (hamburger menu) | all pages |



```
index.html            Home: hero, featured events, categories, how it works
events.html           Event listing with search, filter and sort
event-details.html    Full details for one event (?id=)
register.html         Registration form with live event summary (?id=)
my-registrations.html Registered events with cancel option
style.css             Design system: purple / blue / pink / white gradients
script.js             All logic: data, storage, rendering, validation
README.md             This file
```



1. Put all files in one folder.
2. Open `index.html` in any modern browser (double-click works, no server needed).
3. An internet connection is needed for event photos and Google Fonts. If an image cannot load, a branded gradient placeholder is shown instead.




The 12 sample events are defined in the `EVENTS` array at the top of `script.js`. Each event has a `capacity` and a `booked` count (seats already taken). Only registrations are stored in LocalStorage.


`available seats = capacity − booked − registrations stored for that event`

Seats are calculated from the stored registrations every time they are displayed, so registering decreases them, cancelling increases them, and they can never drift out of sync. When seats reach 0 the Register button becomes "Sold Out", and the form blocks submission. Events whose date has passed show "Registration Closed".


- **Name:** letters, spaces, dots, apostrophes and hyphens; at least 3 characters
- **Email:** standard email format
- **Phone:** valid 10-digit Indian mobile number starting with 6–9 (`+91` and spaces are accepted)
- **College:** at least 3 characters
- **Department:** must be selected
- **Duplicates:** the same email **or** the same phone number cannot register twice for the same event



```json
{
  "id": "CV-LX3K9A2F",
  "eventId": 1,
  "name": "Priya Sharma",
  "email": "priya@college.edu",
  "phone": "9876543210",
  "college": "Example College of Engineering",
  "department": "Computer Science",
  "registeredAt": "2026-12-09T07:06:00.000Z"
}
```


- One `script.js` serves every page. Each page declares itself with `<body data-page="...">`, and the matching initializer runs once on `DOMContentLoaded`.
- All repeated interactions (category chips, cancel buttons, modals) use a single delegated listener, so no duplicate event listeners are created, even after re-rendering.
- All user-entered text is HTML-escaped before it is rendered.


- **Add or edit events:** change the `EVENTS` array in `script.js`.
- **Change colours:** edit the CSS variables at the top of `style.css`.
- **Reset all data:** clear the site's LocalStorage in your browser developer tools, or run `localStorage.removeItem('campusvibe_registrations_v1')` in the console.


LocalStorage is per browser and per device, so registrations are not shared between users. Real multi-user registration would need a backend and database. This project is intentionally frontend-only.