import { useEffect, useState } from 'react';

const SEATS = 23;
const HALL_MIN = 4;
const FIRST_NOTE = ['A-14 · Priya', 'Leave now. 14 min away, 3 patients ahead.'];
const NOTES = [
  FIRST_NOTE,
  ['A-15 · Rahul', "You're next. Please come to reception."],
  ['6 waiting patients', 'Dr. Nair is running 10 min late.'],
  ['A-16 · Fatima', "Waiting at home. We'll tell you when to leave."],
];
const BOOKING_NOTE = ['New booking · A-24', 'Booked for 8:10 PM. Waiting at home.'];

const initial = (key = 0) => ({
  hall: SEATS,
  home: 0,
  total: SEATS,
  boosted: false,
  done: false,
  feed: [{ id: key, title: FIRST_NOTE[0], message: FIRST_NOTE[1] }],
});

/**
 * Drives the "Live · Evening OPD" console: patients drain from the waiting hall
 * to "waiting at home" while bookings keep rising, then the loop restarts.
 */
export default function useOpdConsole() {
  const [state, setState] = useState(() => initial());

  useEffect(() => {
    let timer;
    let noteIdx = 1; // NOTES[0] is already showing as the opening note
    let noteKey = 1;
    let s = initial();

    const push = (next) => {
      s = next;
      setState(next);
    };
    const withNote = (feed, [title, message]) => [{ id: noteKey++, title, message }, ...feed].slice(0, 3);

    const tick = () => {
      if (s.hall > HALL_MIN) {
        const next = { ...s, hall: s.hall - 1, home: s.home + 1 };
        if (next.hall % 5 === 2) {
          next.feed = withNote(next.feed, NOTES[noteIdx % NOTES.length]);
          noteIdx += 1;
        }
        if (next.hall === 12) {
          next.total += 2;
          next.home += 2;
          next.boosted = true;
          next.feed = withNote(next.feed, BOOKING_NOTE);
        }
        push(next);
        timer = setTimeout(tick, 360);
        return;
      }
      push({ ...s, done: true });
      timer = setTimeout(() => {
        push(initial(noteKey++));
        timer = setTimeout(tick, 1000);
      }, 4600);
    };

    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  return { ...state, seats: SEATS, hallMin: HALL_MIN };
}
