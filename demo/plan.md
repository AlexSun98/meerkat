# Plan: Room booking prototype

Source: `requirement.md` (meeting room booking). Adapter: `mui`. Folder: this folder.

## System

- System name: Room booking.
- Roles (from the requirement, "Who uses it"): Staff, Office manager.
- Fixed clock for every time rule: `NOW = 2026-12-02 10:20` (a Wednesday).

## Menus

| Menu id | Label | Built | Why |
|---|---|---|---|
| `rooms` | Rooms | Yes | Screen 1 of the requirement |
| `mybookings` | My bookings | Yes | Screen 2 of the requirement |

The data that both menus use (the rooms and all bookings) lives in `App` and goes to each menu as props.
A booking made on Rooms then shows on My bookings.

## Functions

### Rooms (`rooms`)

| No. | Function | Type | From the requirement |
|---|---|---|---|
| 1 | Room list, with search and filters | list | "A list of the rooms ...", "Search by name, and filter by floor and by the number of people" |
| 2 | Book a room | form-create | "Book a room: pick the date, the start time and the end time, add a title, then confirm" and the Rules |
| 3 | Take a room out of use | other | "The office manager can take a room out of use, for example for repairs" |

- Columns: Name, Floor, Seats, Equipment, Now (Free now, In use until hh:mm, Out of use), Book button.
- A room that is out of use shows "Out of use" and its Book button is disabled.
- The number-of-people filter shows the rooms that hold at least that number.
- Book form fields: Date, Start, End, Title, Number of people.
- Book form checks: end after start; 15 minutes to 4 hours; not in the past; no overlap with another booking of the room; number of people not over the seats.

### My bookings (`mybookings`)

| No. | Function | Type | From the requirement |
|---|---|---|---|
| 1 | My booking list | list | "A list of my bookings: room, date, start, end, title. The next booking comes first" |
| 2 | Booking detail | detail | "Open a booking to see its details" |
| 3 | Cancel a booking | other | "Cancel a booking", "A booking can be cancelled until it starts" |

## Screen states

| Screen | Loading | Empty | No results | Load failed | No access | Saving |
|---|---|---|---|---|---|---|
| Rooms | Yes | Yes | Yes | Yes | No (suggest) | Yes (Book dialog) |
| My bookings | Yes | Yes | No: no search | Yes | No (suggest) | Yes (Cancel dialog) |

## Open points

Each point goes into the page. None blocks the build, so no question is asked before the build.

| # | Question | Suggestion | Basis | Blocking | Where in the page |
|---|---|---|---|---|---|
| Q1 | Can a person see the bookings of other people? | Only "busy until" on Rooms, no names or titles | Requirement, "Not decided yet" | No, but a wrong guess changes privacy | Product question |
| Q2 | Can the office manager cancel someone else's booking? | No for this release | Requirement, "Not decided yet" | No, but it changes permissions | My bookings, function 3 question |
| Q3 | Does a booking hold a number of people? The Rules name it, the Book steps do not | Yes, a required field, checked against the seats | Requirement, Rules line 5 | No, but it is on the main path of the form | Rooms, function 2 question |
| Q4 | How does a room come back into use? | A "Put back in use" action for the office manager | Requirement, "for example for repairs" | No | Rooms, function 3 question |
| Q5 | What happens to the bookings of a room that goes out of use? | none: a person must decide | Not in the requirement | No, but people can lose bookings | Rooms, function 3 question |
| Q6 | Do past bookings show on My bookings? | No. Only bookings that have not ended | "The next booking comes first" | No | My bookings, function 1 question |
| Q7 | Do start and end times use a 15-minute step? | Yes | The shortest booking is 15 minutes | No | Rooms, function 2, Notes of Start |
| Q8 | How far ahead can a person book? | No limit in this release | Not in the requirement | No | Rooms, function 2, Notes of Date |
| Q9 | Where do the rooms come from, and who adds a room? | The office manager keeps the list, outside this release | 12 rooms today, no add function named | No | Product, Data and integrations |
| Q10 | Do the bookings in the shared spreadsheet move into the app before the release? | none | none | No | Product question |

## Not built

- Add, edit or delete a room. The requirement names none of them.
- Put a room back in use (Q4).
- Edit a booking. The requirement names only book and cancel.
- A role switch. The prototype shows one person who is both staff and the office manager.
