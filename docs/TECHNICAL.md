# Technical Documentation: PropSync

## Architecture

PropSync is implemented as a static web application for GitHub Pages deployment. The UI uses HTML5, CSS3, JavaScript and React via CDN for dashboard widgets. Demo persistence uses browser localStorage.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- React 18 CDN
- Font Awesome CDN
- localStorage for demo persistence

## Modules

### Dashboard Module

Renders KPI cards, maintenance summary, amenity usage and current role context. React components update after every maintenance or booking change.

### Maintenance Module

Supports maintenance request creation, filtering and status updates. Status values are:

- Pending
- In Progress
- Completed

### Amenity Module

Supports amenity availability display and booking creation. The booking form validates:

- Required amenity
- Booking date
- Check-in time
- Check-out time
- Check-out after check-in
- No overlap with an existing confirmed booking for the same amenity and date

### Property Module

Displays centralized property, unit, tenant and owner information.

## Data Storage

The demo stores mutable data in browser localStorage:

- `propsyncRequests`
- `propsyncBookings`

Seed data is restored if localStorage is empty.

## Booking Conflict Algorithm

For the same amenity and booking date, two bookings conflict when:

```text
newCheckIn < existingCheckOut AND existingCheckIn < newCheckOut
```

If a conflict is found, the booking is blocked and the user receives a validation message.

## Deployment

Upload the contents of the project folder to a GitHub repository root. Enable GitHub Pages from:

```text
Settings > Pages > Deploy from a branch > main > /root
```

## Production Upgrade Path

For a production system:

- Replace localStorage with MongoDB or PostgreSQL
- Add Node.js and Express.js backend APIs
- Add secure authentication with sessions or JWT
- Add WebSocket or Server-Sent Events for true real-time multi-user updates
- Add audit logs for maintenance and booking changes
- Add role-based access control
