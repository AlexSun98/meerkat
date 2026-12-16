# Requirement: meeting room booking

Our office has 12 meeting rooms. Today people book them in a shared spreadsheet. Two people often book the same room
for the same time, and nobody can see which rooms are free right now. We want a small web app for it.

## Who uses it

- Staff book rooms for their own meetings.
- The office manager looks after the rooms. The office manager can take a room out of use, for example for repairs.

## What it must do

Screen 1, Rooms:

- A list of the rooms: name, floor, how many people fit, the equipment (screen, video call kit, whiteboard), and whether the room is free now.
- Search by name, and filter by floor and by the number of people.
- Book a room: pick the date, the start time and the end time, add a title for the meeting, then confirm.
- A room that is out of use shows that, and nobody can book it.

Screen 2, My bookings:

- A list of my bookings: room, date, start, end, title. The next booking comes first.
- Open a booking to see its details.
- Cancel a booking.

## Rules

- The end time must be after the start time.
- A booking is 15 minutes at the shortest and 4 hours at the longest.
- Nobody can book a time in the past.
- A room cannot have two bookings at the same time. When two people try to book the same slot, the second one gets a clear message.
- The number of people cannot be more than the room holds.
- A booking can be cancelled until it starts. After the start, it cannot be cancelled.

## Not decided yet

We have not decided if a person can see the bookings of other people, or if the office manager can cancel someone else's booking.
