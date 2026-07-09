# Product Requirements Document: PropSync

## Product Summary

PropSync is a real-time property rental, maintenance and amenity management platform for tenants, property owners and property teams. It centralizes rental operations, improves maintenance transparency and prevents amenity booking conflicts through time-window validation.

## Problem Statement

Traditional rental operations often rely on manual phone calls and messages. This creates delayed maintenance tracking, poor status visibility, miscommunication between tenants and owners and conflicts in shared amenity bookings.

## Primary Objectives

- Centralize rental, maintenance and amenity information
- Enable real-time maintenance request status tracking
- Improve transparency between tenants and property owners
- Prevent shared amenity double booking

## Secondary Objectives

- Deliver a simple, clean and responsive user interface
- Provide hands-on learning for building real-time property systems
- Create a scalable foundation for future property management features

## In Scope

- Web-based responsive platform
- Maintenance request creation and tracking
- Amenity availability display
- Amenity booking with check-in and check-out times
- Real-time dashboard-style monitoring
- Tenant and owner role switch for demo flow

## Out of Scope

- Native mobile applications
- Online rental payments
- AI predictive maintenance
- IoT smart property integrations

## Functional Requirements

### Maintenance Management

- Create maintenance request
- View status: Pending, In Progress, Completed
- Update request status
- View request details
- Track created and resolution dates

### Amenity Management

- Display amenities
- Create date and time based bookings
- Track check-in and check-out timings
- Prevent overlapping bookings for the same amenity and date

### Dashboards

- Maintenance overview
- Amenity usage overview
- KPI cards
- Real-time local update behavior

## Non-Functional Requirements

- Performance: lightweight static app with fast local UI response
- Security: login UI placeholder and clear future auth architecture
- Usability: simple, clean, responsive UI
- Scalability: modular data entities and UI sections
- Reliability: booking conflicts are validated before creating bookings

## Core Entities

- Users
- Properties
- Maintenance Requests
- Amenities
- Amenity Bookings

## KPIs

- Maintenance resolution time: target within 48 hours
- Request completion rate: target 90% or higher
- Amenity booking conflicts: 0
- System response time: target 2 seconds or lower
- User satisfaction score: target 4/5 or higher

## Future Enhancements

- Online rental payment integration
- Android and iOS apps
- Push notifications and alerts
- AI maintenance prediction
- IoT device integrations
- Admin analytics and reporting dashboard
