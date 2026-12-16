/* =====================================================================================
   The prototype code: TSX with the components of the adapter. The page compiles it when it opens.

   Rules (the left side shows an error box when one is broken):
   - No import lines and no export lines. Each export of the adapter's packages is in scope by its name,
     with the React hooks (useState ...). The adapter's components.md lists them.
   - Helpers of the page: Numbered and Num (the number badges), useMenu (the screen that shows),
     useScenario (the screen state that the State select shows).
   - function App() is the root. The page mounts it inside the root of the adapter (theme, toasts, dialogs).
   - The code of one screen is one top-level function Menu_<screen id>. <screen id> is the data-screen of its layer.
     A large screen can have parts: Menu_<screen id>_<Part>.
   - Use the components and the tokens of the adapter only. Write no colour and no font size of your own.
   ===================================================================================== */

/* ---------- Shared data: App keeps the rooms and the bookings in state and passes them to each menu ---------- */
// The fixed clock of the prototype. Each time rule and "Free now" use it, so each flow gives the same result
const APP_NOW = '2026-12-02T10:20';
const APP_TODAY = APP_NOW.slice(0, 10);
const APP_TIME = APP_NOW.slice(11, 16);

type AppRoom = { id: string; name: string; floor: number; seats: number; equipment: string[]; outOfUse: boolean };
type AppBooking = { id: string; roomId: string; date: string; start: string; end: string; title: string; people: number; mine: boolean };

// Made-up rooms with a real shape: 12 rooms on 4 floors, one long name, one room with no equipment, one out of use
const APP_ROOMS: AppRoom[] = [
  { id: 'R01', name: 'Wattle', floor: 1, seats: 6, equipment: ['Screen', 'Whiteboard'], outOfUse: false },
  { id: 'R02', name: 'Banksia', floor: 1, seats: 4, equipment: ['Screen'], outOfUse: false },
  { id: 'R03', name: 'Waratah', floor: 1, seats: 12, equipment: ['Screen', 'Video call kit', 'Whiteboard'], outOfUse: false },
  { id: 'R04', name: 'Bottlebrush', floor: 2, seats: 2, equipment: [], outOfUse: false },
  { id: 'R05', name: 'Ironbark', floor: 2, seats: 8, equipment: ['Screen', 'Video call kit'], outOfUse: true },
  { id: 'R06', name: 'Grevillea', floor: 2, seats: 5, equipment: ['Whiteboard'], outOfUse: false },
  { id: 'R07', name: 'Kurrajong', floor: 3, seats: 10, equipment: ['Screen', 'Video call kit'], outOfUse: false },
  { id: 'R08', name: 'Paperbark', floor: 3, seats: 3, equipment: ['Video call kit'], outOfUse: false },
  { id: 'R09', name: 'Jacaranda', floor: 3, seats: 14, equipment: ['Screen', 'Whiteboard'], outOfUse: false },
  { id: 'R10', name: 'Blue Gum', floor: 4, seats: 22, equipment: ['Screen', 'Video call kit', 'Whiteboard'], outOfUse: false },
  { id: 'R11', name: 'Lilly Pilly', floor: 4, seats: 7, equipment: ['Video call kit', 'Whiteboard'], outOfUse: false },
  { id: 'R12', name: 'Old Library Room beside the Kitchen', floor: 4, seats: 9, equipment: ['Whiteboard'], outOfUse: false },
];

// Bookings of the person who uses the prototype (mine) and of other people
const APP_BOOKINGS: AppBooking[] = [
  { id: 'B01', roomId: 'R03', date: '2026-12-02', start: '09:30', end: '11:00', title: 'Quarterly planning', people: 11, mine: false },
  { id: 'B02', roomId: 'R01', date: '2026-12-02', start: '11:00', end: '12:00', title: 'Quarter close check', people: 5, mine: false },
  { id: 'B03', roomId: 'R07', date: '2026-12-02', start: '10:00', end: '10:45', title: 'Supplier call with Pinegrove Freight', people: 4, mine: true },
  { id: 'B04', roomId: 'R02', date: '2026-12-02', start: '14:00', end: '14:30', title: 'Weekly check-in with Tomasz', people: 2, mine: true },
  { id: 'B05', roomId: 'R10', date: '2026-12-03', start: '09:00', end: '12:30', title: 'Onboarding for the new support team', people: 17, mine: true },
  { id: 'B06', roomId: 'R08', date: '2026-12-04', start: '16:15', end: '16:30', title: 'Contract sign-off', people: 3, mine: true },
  { id: 'B07', roomId: 'R09', date: '2026-12-08', start: '13:00', end: '15:00', title: 'Design review of the customer portal, second round with the agency and the legal team', people: 9, mine: true },
  { id: 'B08', roomId: 'R01', date: '2026-12-01', start: '15:00', end: '16:00', title: 'Budget review', people: 6, mine: true },
  { id: 'B09', roomId: 'R11', date: '2026-12-02', start: '10:00', end: '10:30', title: 'Stand-up, data team', people: 7, mine: false },
  { id: 'B10', roomId: 'R04', date: '2026-12-11', start: '08:45', end: '09:00', title: 'Interview: data analyst role', people: 2, mine: true },
];

const APP_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const APP_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// A date as "Wed 2 Dec 2026"
function APP_fmtDate(iso: string) {
  const p = iso.split('-').map(Number);
  return APP_DAYS[new Date(p[0], p[1] - 1, p[2]).getDay()] + ' ' + p[2] + ' ' + APP_MONTHS[p[1] - 1] + ' ' + p[0];
}
function APP_minutes(t: string) { const p = t.split(':').map(Number); return p[0] * 60 + p[1]; }
// The booking of a room that covers the time now
function APP_current(roomId: string, bookings: AppBooking[]) {
  return bookings.find((b) => b.roomId === roomId && b.date === APP_TODAY && b.start <= APP_TIME && APP_TIME < b.end);
}

/* ---------- Rooms: mock data and checks ---------- */
type RoomsForm = { roomId: string; date: string; start: string; end: string; title: string; people: string; errors: Record<string, string>; clash: string };
const ROOMS_FLOORS = [1, 2, 3, 4];

// The checks of the Book dialog: the rules of the requirement
function ROOMS_check(f: RoomsForm, room: AppRoom, bookings: AppBooking[]) {
  const e: Record<string, string> = {};
  if (!f.date) e.date = 'Pick a date';
  else if (f.date < APP_TODAY) e.date = 'Pick today or a later date';
  if (!f.start) e.start = 'Pick a start time';
  else if (f.date === APP_TODAY && f.start < APP_TIME) e.start = 'Pick a start time after ' + APP_TIME + '. That time has passed';
  if (!f.end) e.end = 'Pick an end time';
  else if (f.start) {
    const len = APP_minutes(f.end) - APP_minutes(f.start);
    if (len <= 0) e.end = 'Pick an end time after the start time';
    else if (len < 15) e.end = 'A booking is at least 15 minutes. Pick a later end time';
    else if (len > 240) e.end = 'A booking is at most 4 hours. Pick an earlier end time';
  }
  if (!f.title.trim()) e.title = 'Enter a title for the meeting';
  const n = Number(f.people);
  if (!f.people || !(n >= 1) || Math.floor(n) !== n) e.people = 'Enter the number of people, 1 or more';
  else if (n > room.seats) e.people = room.name + ' holds ' + room.seats + ' people. Pick a bigger room or fewer people';
  let clash = '';
  if (!Object.keys(e).length) {
    const other = bookings.find((b) => b.roomId === room.id && b.date === f.date && b.start < f.end && f.start < b.end);
    if (other) clash = room.name + ' is already booked from ' + other.start + ' to ' + other.end + ' on ' + APP_fmtDate(other.date) + '. Pick another time or another room.';
  }
  return { errors: e, clash };
}

/* =====================================================================================
   Menu: Rooms (list with search and filters, Book dialog, take a room out of use)
   ===================================================================================== */
function Menu_rooms({ rooms, setRooms, bookings, setBookings }: { rooms: AppRoom[]; setRooms: any; bookings: AppBooking[]; setBookings: any }) {
  const [keyword, setKeyword] = useState('');
  const [floor, setFloor] = useState('all');
  const [people, setPeople] = useState('');
  const [form, setForm] = useState<RoomsForm | null>(null);
  const [outRoom, setOutRoom] = useState<AppRoom | null>(null);
  const [rowMenu, setRowMenu] = useState<{ anchor: HTMLElement; room: AppRoom } | null>(null);
  const [toast, setToast] = useState('');
  const sc = useScenario();
  const ready = sc !== 'loading' && sc !== 'error';

  const sorted = rooms.slice().sort((a, b) => a.floor - b.floor || a.name.localeCompare(b.name));
  const all = sc === 'empty' ? [] : sorted;
  const k = keyword.trim().toLowerCase();
  const need = Number(people) || 0;
  const rows = sc === 'no-results' ? [] : all.filter((r) => (!k || r.name.toLowerCase().includes(k)) && (floor === 'all' || String(r.floor) === floor) && r.seats >= need);
  const firstOpen = sorted.find((r) => !r.outOfUse) || sorted[0];

  const openBook = (r: AppRoom) => {
    setRowMenu(null); setOutRoom(null);
    setForm({ roomId: r.id, date: APP_TODAY, start: '10:30', end: '11:00', title: '', people: people, errors: {}, clash: '' });
  };
  useReveal({
    home: () => { setForm(null); setOutRoom(null); setRowMenu(null); },
    2: () => openBook(firstOpen),
    3: () => { setForm(null); setRowMenu(null); setOutRoom(firstOpen); },
  });

  // The Saving state holds the Book dialog open with its buttons busy
  const saving = sc === 'saving';
  const shownForm: RoomsForm | null = saving
    ? { roomId: firstOpen.id, date: APP_TODAY, start: '13:00', end: '14:00', title: 'Sprint review', people: '4', errors: {}, clash: '' }
    : form;
  const formRoom = shownForm ? rooms.find((r) => r.id === shownForm.roomId) || null : null;

  const setField = (key: string, value: string) => setForm((f) => (f ? { ...f, [key]: value, errors: { ...f.errors, [key]: '' }, clash: '' } : f));
  const confirm = () => {
    if (!form || !formRoom) return;
    const res = ROOMS_check(form, formRoom, bookings);
    if (Object.keys(res.errors).length || res.clash) { setForm({ ...form, errors: res.errors, clash: res.clash }); return; }
    setBookings((list: AppBooking[]) => [...list, { id: 'B' + (100 + list.length), roomId: formRoom.id, date: form.date, start: form.start, end: form.end, title: form.title.trim(), people: Number(form.people), mine: true }]);
    setForm(null);
    setToast('Booked ' + formRoom.name + ' for ' + APP_fmtDate(form.date) + ', ' + form.start + ' to ' + form.end + '. It is on My bookings.');
  };
  const takeOut = () => {
    if (!outRoom) return;
    setRooms((list: AppRoom[]) => list.map((r) => (r.id === outRoom.id ? { ...r, outOfUse: true } : r)));
    setToast(outRoom.name + ' is out of use. Nobody can book it.');
    setOutRoom(null);
  };
  const clear = () => { setKeyword(''); setFloor('all'); setPeople(''); };

  const nowCell = (r: AppRoom) => {
    if (r.outOfUse) return <Chip size="small" variant="outlined" label="Out of use" />;
    const cur = APP_current(r.id, bookings);
    return cur ? <Chip size="small" color="warning" variant="outlined" label={'In use until ' + cur.end} /> : <Chip size="small" color="success" label="Free now" />;
  };
  const bookBtn = (r: AppRoom) => (
    <Button size="small" variant="outlined" disabled={r.outOfUse} aria-label={'Book ' + r.name} onClick={() => openBook(r)}>Book</Button>
  );
  const err = (key: string) => (shownForm && shownForm.errors[key]) || '';

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5">Rooms</Typography>
        <Typography variant="body2" color="text.secondary">Now: {APP_fmtDate(APP_TODAY)}, {APP_TIME}</Typography>
      </Box>

      {/* The search and the filters */}
      <Numbered data-k="1" side="left" block>
        <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
          <TextField size="small" placeholder="Search by room name" value={keyword} sx={{ width: 260 }}
            onChange={(e) => setKeyword(e.target.value)}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
          <TextField select size="small" label="Floor" value={floor} sx={{ width: 160 }} onChange={(e) => setFloor(e.target.value)}>
            <MenuItem value="all">All floors</MenuItem>
            {ROOMS_FLOORS.map((f) => <MenuItem key={f} value={String(f)}>{'Floor ' + f}</MenuItem>)}
          </TextField>
          <TextField size="small" type="number" label="People" value={people} sx={{ width: 120 }}
            onChange={(e) => setPeople(e.target.value)} slotProps={{ htmlInput: { min: 1 } }} />
          <Box sx={{ flex: 1 }} />
          <Button size="small" onClick={clear}>Clear filters</Button>
        </Stack>
      </Numbered>

      {/* The table of the rooms */}
      <Paper variant="outlined">
        <TableContainer>
          <Table size="small" aria-label="Rooms">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell sx={{ width: 72 }}>Floor</TableCell>
                <TableCell sx={{ width: 72 }} align="right">Seats</TableCell>
                <TableCell>Equipment</TableCell>
                <TableCell sx={{ width: 168 }}>Now</TableCell>
                <TableCell sx={{ width: 140 }} align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sc === 'loading' && [0, 1, 2, 3, 4].map((i) => (
                <TableRow key={i}>{[0, 1, 2, 3, 4, 5].map((j) => <TableCell key={j}><Skeleton /></TableCell>)}</TableRow>
              ))}
              {sc === 'error' && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ py: 3 }}>
                    <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => setToast('Loading the rooms again')}>Try again</Button>}>
                      Could not load the rooms. Check the connection, then try again.
                    </Alert>
                  </TableCell>
                </TableRow>
              )}
              {ready && all.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Typography variant="subtitle2">No rooms to show</Typography>
                    <Typography variant="body2" color="text.secondary">The room list is empty. Ask the office manager.</Typography>
                  </TableCell>
                </TableRow>
              )}
              {ready && all.length > 0 && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Typography variant="subtitle2">No rooms match</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Change the name, the floor or the number of people.</Typography>
                    <Button variant="outlined" size="small" onClick={clear}>Clear filters</Button>
                  </TableCell>
                </TableRow>
              )}
              {ready && rows.map((r, i) => (
                <TableRow key={r.id} hover>
                  <TableCell><Typography variant="body2">{r.name}</Typography></TableCell>
                  <TableCell>{r.floor}</TableCell>
                  <TableCell align="right" sx={{ fontVariantNumeric: 'tabular-nums' }}>{r.seats}</TableCell>
                  <TableCell>{r.equipment.length ? r.equipment.join(', ') : 'None'}</TableCell>
                  <TableCell>{nowCell(r)}</TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} sx={{ justifyContent: 'flex-end', alignItems: 'center' }}>
                      {i === 0 ? <Numbered data-k="2" side="left">{bookBtn(r)}</Numbered> : bookBtn(r)}
                      <IconButton size="small" aria-label={'More actions for ' + r.name} onClick={(e) => setRowMenu({ anchor: e.currentTarget, room: r })}><MoreVertIcon fontSize="small" /></IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* The row menu. One menu for the table: it opens at the button of the row */}
      <Menu anchorEl={rowMenu ? rowMenu.anchor : null} open={!!rowMenu} onClose={() => setRowMenu(null)}>
        <MenuItem disabled={!!rowMenu && rowMenu.room.outOfUse} onClick={() => { if (rowMenu) { setOutRoom(rowMenu.room); setRowMenu(null); } }}>Take out of use&nbsp;<Num data-k="3" inline /></MenuItem>
      </Menu>

      {/* The Book dialog */}
      <Dialog open={!!shownForm} onClose={() => { if (!saving) setForm(null); }} fullWidth maxWidth="xs">
        <DialogTitle>{formRoom ? 'Book ' + formRoom.name : 'Book a room'}&nbsp;<Num data-k="2" inline /></DialogTitle>
        <DialogContent>
          {shownForm && formRoom && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Floor {formRoom.floor}, {formRoom.seats} seats. {formRoom.equipment.length ? formRoom.equipment.join(', ') : 'No equipment'}.
              </Typography>
              {shownForm.clash && <Alert severity="error">{shownForm.clash}</Alert>}
              <TextField label="Date" type="date" required size="small" value={shownForm.date} onChange={(e) => setField('date', e.target.value)}
                error={!!err('date')} helperText={err('date') || ' '} slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: APP_TODAY } }} />
              <Stack direction="row" spacing={2}>
                <TextField label="Start" type="time" required size="small" fullWidth value={shownForm.start} onChange={(e) => setField('start', e.target.value)}
                  error={!!err('start')} helperText={err('start') || ' '} slotProps={{ inputLabel: { shrink: true }, htmlInput: { step: 900 } }} />
                <TextField label="End" type="time" required size="small" fullWidth value={shownForm.end} onChange={(e) => setField('end', e.target.value)}
                  error={!!err('end')} helperText={err('end') || ' '} slotProps={{ inputLabel: { shrink: true }, htmlInput: { step: 900 } }} />
              </Stack>
              <TextField label="Title" required size="small" value={shownForm.title} onChange={(e) => setField('title', e.target.value)}
                error={!!err('title')} helperText={err('title') || ' '} />
              <TextField label="Number of people" type="number" required size="small" value={shownForm.people} onChange={(e) => setField('people', e.target.value)}
                error={!!err('people')} helperText={err('people') || 'Up to ' + formRoom.seats} slotProps={{ htmlInput: { min: 1, max: formRoom.seats } }} />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setForm(null)} disabled={saving}>Cancel</Button>
          <Button variant="contained" onClick={confirm} disabled={saving}>{saving ? 'Booking...' : 'Confirm booking'}</Button>
        </DialogActions>
      </Dialog>

      {/* The confirm of Take out of use */}
      <Dialog open={!!outRoom} onClose={() => setOutRoom(null)} fullWidth maxWidth="xs">
        <DialogTitle>{outRoom ? 'Take ' + outRoom.name + ' out of use?' : ''}&nbsp;<Num data-k="3" inline /></DialogTitle>
        <DialogContent>
          <Typography variant="body2">Nobody can book {outRoom ? outRoom.name : 'the room'} while it is out of use. The list shows it as Out of use.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOutRoom(null)}>Keep in use</Button>
          <Button variant="contained" color="warning" onClick={takeOut}>Take room out of use</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast('')} message={toast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </Box>
  );
}

/* ---------- My bookings: helpers ---------- */
function MYB_started(b: AppBooking) { return b.date < APP_TODAY || (b.date === APP_TODAY && b.start <= APP_TIME); }
function MYB_ended(b: AppBooking) { return b.date < APP_TODAY || (b.date === APP_TODAY && b.end <= APP_TIME); }

/* =====================================================================================
   Menu: My bookings (list, detail page, cancel a booking)
   ===================================================================================== */
function Menu_mybookings({ rooms, bookings, setBookings, onFindRoom }: { rooms: AppRoom[]; bookings: AppBooking[]; setBookings: any; onFindRoom: () => void }) {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [curId, setCurId] = useState('');
  const [ask, setAsk] = useState<AppBooking | null>(null);
  const [toast, setToast] = useState('');
  const sc = useScenario();
  const ready = sc !== 'loading' && sc !== 'error';

  // My bookings that have not ended, the next one first
  const mine = bookings.filter((b) => b.mine && !MYB_ended(b)).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const rows = sc === 'empty' ? [] : mine;
  const firstOpen = mine.find((b) => !MYB_started(b)) || mine[0];
  const roomOf = (id: string) => rooms.find((r) => r.id === id) || rooms[0];
  const open = (b: AppBooking) => { setAsk(null); setCurId(b.id); setView('detail'); };
  useReveal({
    home: () => { setAsk(null); setView('list'); },
    2: () => { if (mine[0]) open(mine[0]); },
    3: () => { if (firstOpen) open(firstOpen); },
  });

  // The Saving state holds the cancel dialog open with its buttons busy
  const saving = sc === 'saving' && !!firstOpen;
  const curView = saving ? 'detail' : sc === 'default' ? view : 'list';
  const cur = saving ? firstOpen : bookings.find((b) => b.id === curId) || mine[0];
  const asking = saving ? firstOpen : ask;

  const cancel = () => {
    if (!ask) return;
    const room = roomOf(ask.roomId);
    setBookings((list: AppBooking[]) => list.filter((b) => b.id !== ask.id));
    setAsk(null); setView('list');
    setToast('Booking cancelled. ' + room.name + ' is free again from ' + ask.start + ' to ' + ask.end + '.');
  };

  const overlays = (
    <>
      <Dialog open={!!asking} onClose={() => { if (!saving) setAsk(null); }} fullWidth maxWidth="xs">
        <DialogTitle>Cancel this booking?&nbsp;<Num data-k="3" inline /></DialogTitle>
        <DialogContent>
          {asking && (
            <Typography variant="body2">
              {roomOf(asking.roomId).name}, {APP_fmtDate(asking.date)}, {asking.start} to {asking.end}. The room becomes free for other people.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAsk(null)} disabled={saving}>Keep booking</Button>
          <Button variant="contained" color="error" onClick={cancel} disabled={saving}>{saving ? 'Cancelling...' : 'Cancel booking'}</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast('')} message={toast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </>
  );

  /* ----- The detail page ----- */
  if (curView === 'detail' && cur) {
    const room = roomOf(cur.roomId);
    const started = MYB_started(cur);
    return (
      <Box sx={{ p: 3 }}>
        <Breadcrumbs sx={{ mb: 1 }}>
          <Link component="button" variant="body2" onClick={() => setView('list')}>My bookings</Link>
          <Typography variant="body2" color="text.primary">{cur.title}</Typography>
        </Breadcrumbs>
        <Stack direction="row" spacing={2} sx={{ mb: 3, alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h5">{cur.title}</Typography>
          <Numbered data-k="3"><Button variant="outlined" color="error" size="small" disabled={started} onClick={() => setAsk(cur)}>Cancel booking</Button></Numbered>
        </Stack>
        {started && (
          <Alert severity="info" sx={{ mb: 2 }}>This booking started at {cur.start}. A booking cannot be cancelled after it starts.</Alert>
        )}
        <Numbered data-k="2" side="left" block>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" sx={{ mb: 2 }}>Booking details</Typography>
              <Stack spacing={1.5}>
                {[['Room', room.name], ['Floor', 'Floor ' + room.floor], ['Date', APP_fmtDate(cur.date)], ['Start', cur.start], ['End', cur.end], ['Number of people', String(cur.people)]].map(([label, value]) => (
                  <Stack key={label} direction="row" spacing={2}>
                    <Typography variant="body2" color="text.secondary" sx={{ width: 160, flexShrink: 0 }}>{label}</Typography>
                    <Typography variant="body2">{value}</Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Numbered>
        {overlays}
      </Box>
    );
  }

  /* ----- The list page ----- */
  const titleLink = (b: AppBooking) => (
    <Link component="button" variant="body2" sx={{ textAlign: 'left' }} onClick={() => open(b)}>{b.title}</Link>
  );
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5">My bookings</Typography>
        <Typography variant="body2" color="text.secondary">Now: {APP_fmtDate(APP_TODAY)}, {APP_TIME}. The next booking comes first.</Typography>
      </Box>
      <Numbered data-k="1" side="left" block>
        <Paper variant="outlined">
          <TableContainer>
            <Table size="small" aria-label="My bookings">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 200 }}>Room</TableCell>
                  <TableCell sx={{ width: 150 }}>Date</TableCell>
                  <TableCell sx={{ width: 72 }}>Start</TableCell>
                  <TableCell sx={{ width: 72 }}>End</TableCell>
                  <TableCell>Title</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sc === 'loading' && [0, 1, 2, 3].map((i) => (
                  <TableRow key={i}>{[0, 1, 2, 3, 4].map((j) => <TableCell key={j}><Skeleton /></TableCell>)}</TableRow>
                ))}
                {sc === 'error' && (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ py: 3 }}>
                      <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => setToast('Loading your bookings again')}>Try again</Button>}>
                        Could not load your bookings. Check the connection, then try again.
                      </Alert>
                    </TableCell>
                  </TableRow>
                )}
                {ready && rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography variant="subtitle2">You have no bookings</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Find a free room and book it. It then shows here.</Typography>
                      <Button variant="outlined" size="small" onClick={onFindRoom}>Find a room</Button>
                    </TableCell>
                  </TableRow>
                )}
                {ready && rows.map((b, i) => (
                  <TableRow key={b.id} hover>
                    <TableCell>{roomOf(b.roomId).name}</TableCell>
                    <TableCell>{APP_fmtDate(b.date)}</TableCell>
                    <TableCell sx={{ fontVariantNumeric: 'tabular-nums' }}>{b.start}</TableCell>
                    <TableCell sx={{ fontVariantNumeric: 'tabular-nums' }}>{b.end}</TableCell>
                    <TableCell>{i === 0 ? <Numbered data-k="2">{titleLink(b)}</Numbered> : titleLink(b)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Numbered>
      {overlays}
    </Box>
  );
}

/* ★ Add the function Menu_<menu id> of a new menu here */

/* =====================================================================================
   The app: the navigation and the menu that shows.
   The product has its own navigation. This side navigation is a stand-in for it.
   App fills the frame of the prototype (height 100%).
   ===================================================================================== */
// One entry for each menu. built: false is a menu with no prototype yet (it shows a message)
const NAV: { key: string; label: string; built: boolean }[] = [
  { key: 'rooms', label: 'Rooms', built: true },
  { key: 'mybookings', label: 'My bookings', built: true },
  // ★ Add the nav item of a new menu here (last in its group)
];

function App() {
  const [menu, switchMenu] = useMenu();
  const [rooms, setRooms] = useState(APP_ROOMS);
  const [bookings, setBookings] = useState(APP_BOOKINGS);
  return (
    <Box sx={{ display: 'flex', flex: 1, minWidth: 0, height: '100%', bgcolor: 'background.default' }}>
      <Box sx={{ width: 208, flexShrink: 0, borderRight: 1, borderColor: 'divider', bgcolor: 'grey.50', overflowY: 'auto' }}>
        <Stack direction="row" spacing={1} sx={{ p: 2, alignItems: 'center' }}>
          <Avatar sx={{ width: 28, height: 28, bgcolor: 'primary.main', fontSize: 14 }}>RB</Avatar>
          <Typography variant="subtitle2">Room booking</Typography>
        </Stack>
        <List dense>
          {NAV.map((n) => (
            <ListItemButton key={n.key} selected={menu === n.key} onClick={() => switchMenu(n.key)}>
              <ListItemText primary={n.label} />
            </ListItemButton>
          ))}
        </List>
      </Box>
      {/* The page of a menu scrolls in this box */}
      <Box sx={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
        {menu === 'rooms' && <Menu_rooms rooms={rooms} setRooms={setRooms} bookings={bookings} setBookings={setBookings} />}
        {menu === 'mybookings' && <Menu_mybookings rooms={rooms} bookings={bookings} setBookings={setBookings} onFindRoom={() => switchMenu('rooms')} />}
        {/* ★ Add the line of a new menu here: {menu === 'orders' && <Menu_orders />} */}
      </Box>
    </Box>
  );
}
