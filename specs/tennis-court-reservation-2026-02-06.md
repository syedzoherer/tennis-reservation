# Tennis Court Reservation App Specification

**Version:** 1.0
**Date:** 2026-02-06
**Author:** Generated with Kiro CLI
**Status:** Draft

---

## Overview

### Purpose

A frontend React application that allows users to reserve tennis courts at a facility with 4 courts. The app provides a simple, polished interface for viewing court availability and making/canceling reservations. All data is persisted locally using browser localStorage.

### Goals

- Enable users to quickly view court availability for today and tomorrow
- Allow simple one-click reservation with just a name
- Provide clear visual feedback on slot availability
- Support reservation cancellation with reasonable restrictions

### Non-Goals

- User authentication/accounts (not in this phase)
- Backend server or database integration
- Payment processing
- Recurring reservations
- Multi-facility support

### Success Criteria

- User can view all 4 courts and their availability at a glance
- Reservation flow completes in under 10 seconds
- No double-bookings occur
- Past reservations are automatically cleaned up

---

## Functional Requirements

### FR-1: View Daily Schedule

**Description:** Users can view the reservation schedule for all 4 courts for a selected day (today or tomorrow).

**User Story:** As a user, I want to see which time slots are available across all courts, so that I can find a suitable time to play.

**Acceptance Criteria:**
- [ ] Display all 14 time slots (7 AM - 9 PM) for each of the 4 courts
- [ ] Show date selector to switch between today and tomorrow
- [ ] Available slots are visually distinct from booked slots
- [ ] Booked slots show the reserver's name
- [ ] Current time indicator for today's view

**Priority:** P0

**Dependencies:** None

---

### FR-2: Make Reservation

**Description:** Users can reserve an available time slot on a specific court by providing their name.

**User Story:** As a user, I want to book an available court slot, so that I have a guaranteed time to play tennis.

**Acceptance Criteria:**
- [ ] User can click on an available slot to initiate booking
- [ ] Modal/form prompts for user's name
- [ ] Name is required and must be non-empty (trimmed)
- [ ] System checks if user already has a booking (by name, case-insensitive)
- [ ] If user has existing booking, show error message
- [ ] On success, slot immediately shows as booked
- [ ] Reservation persists in localStorage

**Priority:** P0

**Dependencies:** FR-1

---

### FR-3: Cancel Reservation

**Description:** Users can cancel their own reservation if it's more than 1 hour before the slot time.

**User Story:** As a user, I want to cancel my reservation if my plans change, so that others can use the court.

**Acceptance Criteria:**
- [ ] User can click on their booked slot to see cancellation option
- [ ] System prompts for name confirmation to cancel
- [ ] Cancellation only allowed if slot is >1 hour in the future
- [ ] If within 1 hour, show message explaining restriction
- [ ] On success, slot returns to available state
- [ ] localStorage is updated immediately

**Priority:** P0

**Dependencies:** FR-2

---

### FR-4: One Booking Per Person

**Description:** Each person (identified by name) can only have one active reservation at a time.

**User Story:** As a facility manager, I want to limit bookings to one per person, so that courts are fairly distributed.

**Acceptance Criteria:**
- [ ] System checks all future reservations for matching name (case-insensitive)
- [ ] If match found, booking is rejected with clear message
- [ ] Message indicates when/where their existing booking is
- [ ] After cancellation, user can make a new booking

**Priority:** P0

**Dependencies:** FR-2

---

### FR-5: Auto-Cleanup Past Reservations

**Description:** Reservations for past time slots are automatically removed from localStorage.

**User Story:** As a user, I want old reservations cleared automatically, so that storage doesn't grow indefinitely.

**Acceptance Criteria:**
- [ ] On app load, remove all reservations where slot end time has passed
- [ ] Cleanup runs before displaying the schedule
- [ ] No user action required

**Priority:** P1

**Dependencies:** None

---

### FR-6: Conflict Prevention

**Description:** Prevent double-booking when multiple browser tabs attempt to reserve the same slot.

**User Story:** As a user, I want assurance that my booking won't conflict with someone else's, so that I don't show up to a taken court.

**Acceptance Criteria:**
- [ ] Before confirming booking, re-check localStorage for conflicts
- [ ] If slot was taken since page load, show error and refresh view
- [ ] User can then select a different available slot

**Priority:** P1

**Dependencies:** FR-2

---

## Non-Functional Requirements

### NFR-1: Performance

**Category:** Performance

**Description:** App should load and respond quickly for a smooth user experience.

**Acceptance Criteria:**
- Initial load < 2 seconds
- Slot click to modal open < 100ms
- Booking confirmation < 200ms
- Date switching < 100ms

**Priority:** P1

**Measurement:** Manual testing, browser dev tools

---

### NFR-2: Usability

**Category:** Usability

**Description:** Interface should be intuitive and visually polished.

**Acceptance Criteria:**
- Clear visual distinction between available/booked/past slots
- Responsive design works on mobile and desktop
- Color scheme is accessible (sufficient contrast)
- Touch-friendly tap targets (min 44px)

**Priority:** P0

**Measurement:** Manual testing on various devices

---

### NFR-3: Data Persistence

**Category:** Reliability

**Description:** Reservations must persist across browser sessions.

**Acceptance Criteria:**
- All reservations stored in localStorage
- Data survives page refresh
- Data survives browser close/reopen
- Graceful handling if localStorage is full or unavailable

**Priority:** P0

**Measurement:** Manual testing

---

## User Personas

### Casual Player

- **Role:** Recreational tennis player
- **Background:** Plays tennis 1-2 times per week for fun
- **Goals:** 
  - Quickly find and book an available court
  - Book at convenient times (evenings, weekends)
- **Pain Points:**
  - Complicated booking systems
  - Not knowing if courts are available
- **Technical Proficiency:** Beginner to Intermediate

---

## User Workflows

### Workflow 1: Make a Reservation

**Actors:** User

**Preconditions:**
- User has browser open to the app
- User does not have an existing reservation

**Steps:**
1. User opens the app
2. System displays today's schedule for all 4 courts
3. User optionally switches to tomorrow's view
4. User clicks on an available (green) slot
5. System displays booking modal with name input
6. User enters their name and clicks "Reserve"
7. System validates name and checks for existing bookings
8. System saves reservation to localStorage
9. System updates UI to show slot as booked

**Happy Path:** Steps 1-9 complete successfully

**Alternative Paths:**
- **Alt 1:** If user has existing booking, show error with booking details
- **Alt 2:** If slot was taken (race condition), show error and refresh

**Error Cases:**
- **Error 1:** Empty name → Show validation error, keep modal open
- **Error 2:** localStorage full → Show error message

**Postconditions:**
- Slot shows as booked with user's name
- Reservation persisted in localStorage

---

### Workflow 2: Cancel a Reservation

**Actors:** User

**Preconditions:**
- User has an existing reservation
- Reservation is more than 1 hour in the future

**Steps:**
1. User opens the app
2. User locates their booked slot (shows their name)
3. User clicks on their booked slot
4. System displays cancellation modal
5. User confirms by entering their name
6. System validates name matches reservation
7. System removes reservation from localStorage
8. System updates UI to show slot as available

**Happy Path:** Steps 1-8 complete successfully

**Alternative Paths:**
- **Alt 1:** If within 1 hour of slot, show message that cancellation is not allowed

**Error Cases:**
- **Error 1:** Name doesn't match → Show error, keep modal open

**Postconditions:**
- Slot returns to available state
- User can now make a new reservation

---

## Data Model

### Entity: Reservation

```typescript
interface Reservation {
  id: string;           // UUID, unique identifier
  courtNumber: number;  // 1-4
  date: string;         // ISO date string (YYYY-MM-DD)
  startHour: number;    // 7-20 (7 AM to 8 PM start times)
  name: string;         // Reserver's name
  createdAt: string;    // ISO timestamp
}
```

**Constraints:**
- `courtNumber` must be 1, 2, 3, or 4
- `startHour` must be between 7 and 20 inclusive
- `name` must be non-empty after trimming
- Combination of `courtNumber`, `date`, and `startHour` must be unique

**Storage Key:** `tennis-reservations`

**Storage Format:**
```typescript
// localStorage value is JSON array of Reservation objects
Reservation[]
```

---

## Architecture

### Component Structure

```
src/
├── App.tsx                 # Main app component
├── components/
│   ├── Header.tsx          # App title, date selector
│   ├── CourtGrid.tsx       # Grid of all 4 courts
│   ├── Court.tsx           # Single court with time slots
│   ├── TimeSlot.tsx        # Individual bookable slot
│   ├── BookingModal.tsx    # Modal for making reservation
│   └── CancelModal.tsx     # Modal for canceling reservation
├── hooks/
│   └── useReservations.ts  # localStorage CRUD operations
├── utils/
│   ├── storage.ts          # localStorage helpers
│   ├── dateUtils.ts        # Date/time formatting
│   └── validation.ts       # Input validation
├── types/
│   └── index.ts            # TypeScript interfaces
└── styles/
    └── index.css           # Global styles (Tailwind or CSS)
```

### Technology Stack

**Frontend:**
- Framework: React 18
- Language: TypeScript
- Build Tool: Vite
- Styling: Tailwind CSS
- State: React useState/useEffect (no external state library needed)

**Rationale:**
- React + TypeScript for type safety and component reusability
- Vite for fast development experience
- Tailwind for rapid, polished UI development
- No backend needed - localStorage sufficient for single-facility use

---

## UI Design

### Layout

```
┌─────────────────────────────────────────────────────────┐
│  🎾 Tennis Court Reservations    [Today] [Tomorrow]     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   Court 1      Court 2      Court 3      Court 4       │
│  ┌────────┐   ┌────────┐   ┌────────┐   ┌────────┐    │
│  │ 7 AM ○ │   │ 7 AM ○ │   │ 7 AM ● │   │ 7 AM ○ │    │
│  │ 8 AM ○ │   │ 8 AM ● │   │ 8 AM ○ │   │ 8 AM ○ │    │
│  │ 9 AM ● │   │ 9 AM ○ │   │ 9 AM ○ │   │ 9 AM ○ │    │
│  │ ...    │   │ ...    │   │ ...    │   │ ...    │    │
│  │ 8 PM ○ │   │ 8 PM ○ │   │ 8 PM ○ │   │ 8 PM ● │    │
│  └────────┘   └────────┘   └────────┘   └────────┘    │
│                                                         │
│  ○ Available   ● Booked   ◐ Past (today only)          │
└─────────────────────────────────────────────────────────┘
```

### Slot States & Colors

| State | Color | Interaction |
|-------|-------|-------------|
| Available | Green (#22c55e) | Clickable → Opens booking modal |
| Booked (others) | Red (#ef4444) | Shows name on hover, not clickable |
| Booked (self) | Blue (#3b82f6) | Clickable → Opens cancel modal |
| Past | Gray (#9ca3af) | Not clickable, slightly faded |

### Booking Modal

```
┌─────────────────────────────────┐
│  Reserve Court 2                │
│  Sunday, Feb 8 at 3 PM          │
│                                 │
│  Your Name:                     │
│  ┌───────────────────────────┐  │
│  │                           │  │
│  └───────────────────────────┘  │
│                                 │
│  [Cancel]           [Reserve]   │
└─────────────────────────────────┘
```

---

## Error Handling

### Scenario 1: User Already Has Booking

**Trigger:** User tries to book but already has a reservation

**Handling:**
- Check all future reservations for name match (case-insensitive)
- Display error in modal with existing booking details

**User Experience:**
- "You already have a reservation: Court 2 on Feb 7 at 3 PM. Please cancel it first to make a new booking."

---

### Scenario 2: Slot Taken (Race Condition)

**Trigger:** Slot was booked by another tab/session since page loaded

**Handling:**
- Re-read localStorage before confirming booking
- If conflict found, reject and refresh view

**User Experience:**
- "Sorry, this slot was just booked. The schedule has been refreshed."

---

### Scenario 3: Cancellation Too Late

**Trigger:** User tries to cancel within 1 hour of slot time

**Handling:**
- Calculate time until slot start
- If < 1 hour, prevent cancellation

**User Experience:**
- "Reservations cannot be canceled within 1 hour of the start time."

---

### Scenario 4: localStorage Unavailable

**Trigger:** Browser doesn't support localStorage or it's full

**Handling:**
- Catch errors on read/write
- Display user-friendly error message

**User Experience:**
- "Unable to save reservation. Please check your browser settings or clear some storage."

---

## Testing Strategy

### Manual Testing Checklist

**Booking Flow:**
- [ ] Can book available slot
- [ ] Cannot book already-booked slot
- [ ] Cannot book past slot
- [ ] Cannot book if already have reservation
- [ ] Booking persists after refresh

**Cancellation Flow:**
- [ ] Can cancel own booking >1 hour ahead
- [ ] Cannot cancel within 1 hour
- [ ] Cannot cancel someone else's booking
- [ ] After cancel, can make new booking

**Date Navigation:**
- [ ] Today shows correct date
- [ ] Tomorrow shows correct date
- [ ] Past slots grayed out on today
- [ ] All slots available on tomorrow (unless booked)

**Edge Cases:**
- [ ] Name with spaces only rejected
- [ ] Name matching is case-insensitive
- [ ] Midnight rollover handled correctly
- [ ] Multiple tabs don't cause conflicts

---

## Implementation Phases

### Phase 1: Core Structure (Day 1)

**Deliverables:**
- Project setup with Vite + React + TypeScript + Tailwind
- Basic component structure
- Type definitions
- localStorage utility functions

**Success Criteria:**
- [ ] App runs locally
- [ ] Components render placeholder content

---

### Phase 2: View & Display (Day 1-2)

**Deliverables:**
- Court grid layout
- Time slot display
- Date selector (today/tomorrow)
- Visual styling for slot states

**Success Criteria:**
- [ ] All 4 courts display with 14 slots each
- [ ] Can switch between today and tomorrow
- [ ] Slots show correct visual state

---

### Phase 3: Booking Flow (Day 2)

**Deliverables:**
- Booking modal
- Name input and validation
- Reservation creation and storage
- Duplicate booking prevention

**Success Criteria:**
- [ ] Can complete a booking
- [ ] Booking appears immediately
- [ ] Booking persists after refresh
- [ ] Cannot double-book

---

### Phase 4: Cancellation & Polish (Day 3)

**Deliverables:**
- Cancellation modal
- Time-based cancellation restriction
- Auto-cleanup of past reservations
- UI polish and responsive design

**Success Criteria:**
- [ ] Can cancel valid reservations
- [ ] Cannot cancel too-late reservations
- [ ] Past reservations cleaned up
- [ ] Looks good on mobile and desktop

---

## Open Questions

None at this time - all requirements clarified.

---

## Appendix

### Time Slot Reference

| Slot | Start | End |
|------|-------|-----|
| 1 | 7 AM | 8 AM |
| 2 | 8 AM | 9 AM |
| 3 | 9 AM | 10 AM |
| 4 | 10 AM | 11 AM |
| 5 | 11 AM | 12 PM |
| 6 | 12 PM | 1 PM |
| 7 | 1 PM | 2 PM |
| 8 | 2 PM | 3 PM |
| 9 | 3 PM | 4 PM |
| 10 | 4 PM | 5 PM |
| 11 | 5 PM | 6 PM |
| 12 | 6 PM | 7 PM |
| 13 | 7 PM | 8 PM |
| 14 | 8 PM | 9 PM |

### localStorage Schema

```json
{
  "tennis-reservations": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "courtNumber": 2,
      "date": "2026-02-07",
      "startHour": 15,
      "name": "John",
      "createdAt": "2026-02-06T21:15:00.000Z"
    }
  ]
}
```

### Change Log

- **v1.0** (2026-02-06): Initial specification
