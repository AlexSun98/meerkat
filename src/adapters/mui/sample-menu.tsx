/* The sample menu of the mui adapter: Material UI components.
   build-offline.js puts this code into the protoTpl of the skeleton. See components.md. */

/* ---------- ★Sample menu: mock data (write one more set like this for a new menu; put a prefix on the names) ---------- */
type DemoItem = { id: string; name: string; status: string; owner: string; created: string; remark: string };
const DEMO_FIRST: DemoItem[] = [
  { id: '★PRE-2026-0001', name: '★Bluewattle Trading', status: '★Option 1', owner: '★Maya Ellis', created: '2026-09-28', remark: '★Asked for a call next week about the renewal' },
  // ★ Add rows until there are 8 to 10. Use realistic, made-up business data for the user's market
];
const DEMO_STATES = ['★Option 1', '★Option 2'];
// ★ The colour of each state, as a Chip color: 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'
const DEMO_COLOR: Record<string, any> = { '★Option 1': 'success', '★Option 2': 'default' };

/* =====================================================================================
   Menu: ★Sample menu (list, detail page, create and edit dialog)
   ===================================================================================== */
type DemoForm = { id: string; name: string; status: string; editing: boolean; invalid: { name: boolean; status: boolean } };

function Menu_demo() {
  const [list, setList] = useState(DEMO_FIRST);
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [curId, setCurId] = useState(DEMO_FIRST[0].id);
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(0);
  const [form, setForm] = useState<DemoForm | null>(null);
  const [rowMenu, setRowMenu] = useState<{ anchor: HTMLElement; item: DemoItem } | null>(null);
  const [toast, setToast] = useState('');
  // The screen state that the State select of the page shows: 'default', or a Screen states row with In prototype = Yes
  const sc = useScenario();
  const ready = sc !== 'loading' && sc !== 'error';
  const shown = sc === 'empty' ? [] : list;

  const k = keyword.trim().toLowerCase();
  const filtered = sc === 'no-results' ? [] : shown.filter((c) => (!k || (c.name + ' ' + c.owner).toLowerCase().includes(k)) && (status === 'all' || c.status === status));
  const rows = filtered.slice(page * 10, page * 10 + 10);
  const cur = list.find((c) => c.id === curId) || list[0];

  const openDetail = (c: DemoItem) => { setCurId(c.id); setView('detail'); setRowMenu(null); };
  const openForm = (c: DemoItem | null) => { setRowMenu(null); setForm({ id: c ? c.id : '', name: c ? c.name : '', status: c ? c.status : '', editing: !!c, invalid: { name: false, status: false } }); };
  // Functions 3 and 4 show on the detail page. The function bar and the spec cards open it with these steps
  useReveal({
    home: () => { setRowMenu(null); setForm(null); setView('list'); },
    3: () => { setForm(null); openDetail(DEMO_FIRST[0]); },
    4: () => { setForm(null); openDetail(DEMO_FIRST[0]); },
  });
  const save = () => {
    if (!form) return;
    const invalid = { name: !(form.name.length >= 2 && form.name.length <= 20), status: !form.status };
    if (invalid.name || invalid.status) { setForm({ ...form, invalid }); return; }
    if (form.editing) {
      setList((all) => all.map((c) => (c.id === form.id ? { ...c, name: form.name, status: form.status } : c)));
      setToast('Saved');
    } else {
      const id = '★PRE-2026-' + (1001 + list.length);
      setList((all) => [{ id, name: form.name, status: form.status, owner: '', created: new Date().toISOString().slice(0, 10), remark: '' }, ...all]);
      setToast('Created. It is the first row of the list.');
    }
    setForm(null);
  };

  // The create and edit dialog, and the message after an action
  const overlays = (
    <>
      <Dialog open={!!form} onClose={() => setForm(null)} fullWidth maxWidth="xs">
        <DialogTitle>{form && form.editing ? 'Edit ★item' : 'Create ★item'}</DialogTitle>
        <DialogContent>
          {form && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField label="★Field name" required size="small" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                error={form.invalid.name} helperText={form.invalid.name ? '★Enter 2 to 20 characters' : ' '} />
              <TextField select label="State" required size="small" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                error={form.invalid.status} helperText={form.invalid.status ? 'Select a state' : ' '}>
                {DEMO_STATES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </TextField>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setForm(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} message={toast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </>
  );

  /* ----- The detail page ----- */
  if (view === 'detail') {
    return (
      <Box sx={{ p: 3 }}>
        <Breadcrumbs sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">★Group name</Typography>
          <Link component="button" variant="body2" onClick={() => setView('list')}>★Sample menu</Link>
          <Typography variant="body2" color="text.primary">{cur.name}</Typography>
        </Breadcrumbs>
        <Stack direction="row" sx={{ mb: 3, alignItems: 'center', justifyContent: 'space-between' }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography variant="h5">{cur.name}</Typography>
            <Chip size="small" label={cur.status} color={DEMO_COLOR[cur.status] || 'default'} />
          </Stack>
          <Numbered data-k="4"><Button variant="outlined" size="small" startIcon={<EditIcon />} onClick={() => openForm(cur)}>Edit</Button></Numbered>
        </Stack>
        <Numbered data-k="3" side="left" block>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" sx={{ mb: 2 }}>Basic information</Typography>
              <Stack spacing={1.5}>
                {[['★ID', cur.id], ['★Field', cur.name], ['Owner', cur.owner || '-'], ['Created', cur.created], ['Notes', cur.remark || '-']].map(([label, value]) => (
                  <Stack key={label} direction="row" spacing={2}>
                    <Typography variant="body2" color="text.secondary" sx={{ width: 120, flexShrink: 0 }}>{label}</Typography>
                    <Typography variant="body2">{value}</Typography>
                  </Stack>
                ))}
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 120, flexShrink: 0 }}>State</Typography>
                  <Chip size="small" label={cur.status} color={DEMO_COLOR[cur.status] || 'default'} />
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Numbered>
        {overlays}
      </Box>
    );
  }

  /* ----- The list page ----- */
  return (
    <Box sx={{ p: 3 }}>
      {/* The page header: breadcrumbs, then the title with the main action */}
      <Breadcrumbs sx={{ mb: 1 }}>
        <Typography variant="body2" color="text.secondary">★Group name</Typography>
        <Typography variant="body2" color="text.primary">★Sample menu</Typography>
      </Breadcrumbs>
      <Stack direction="row" sx={{ mb: 3, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h5">★Sample menu</Typography>
        <Numbered data-k="2"><Button variant="contained" size="small" startIcon={<AddIcon />} onClick={() => openForm(null)}>★Main action</Button></Numbered>
      </Stack>

      {/* The filters */}
      <Numbered data-k="1" side="left" block>
        <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
          <TextField size="small" placeholder="★Filter hint" value={keyword} sx={{ width: 260 }}
            onChange={(e) => { setKeyword(e.target.value); setPage(0); }}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
          <TextField select size="small" value={status} sx={{ width: 180 }} onChange={(e) => { setStatus(e.target.value); setPage(0); }}>
            <MenuItem value="all">State: all</MenuItem>
            {DEMO_STATES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <Box sx={{ flex: 1 }} />
          <Button size="small" onClick={() => { setKeyword(''); setStatus('all'); setPage(0); setToast('The filters are clear'); }}>Reset</Button>
        </Stack>
      </Numbered>

      {/* The table */}
      <Paper variant="outlined">
        <TableContainer>
          <Table size="small" aria-label="★Sample menu">
            <TableHead>
              <TableRow>
                <TableCell>★Column 1</TableCell>
                <TableCell sx={{ width: 128 }}>State</TableCell>
                <TableCell>★Column 3</TableCell>
                <TableCell sx={{ width: 120 }}>Created</TableCell>
                <TableCell sx={{ width: 72 }} align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sc === 'loading' && [0, 1, 2, 3, 4].map((i) => (
                <TableRow key={i}>{[0, 1, 2, 3, 4].map((j) => <TableCell key={j}><Skeleton /></TableCell>)}</TableRow>
              ))}
              {sc === 'error' && (
                <TableRow>
                  <TableCell colSpan={5} sx={{ py: 3 }}>
                    <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => setToast('Loading the list again')}>Try again</Button>}>
                      Could not load the ★items. Check the connection, then try again.
                    </Alert>
                  </TableCell>
                </TableRow>
              )}
              {ready && shown.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                    <Typography variant="subtitle2">No ★items yet</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Create the first ★item to see it here.</Typography>
                    <Button variant="outlined" size="small" startIcon={<AddIcon />} onClick={() => openForm(null)}>★Main action</Button>
                  </TableCell>
                </TableRow>
              )}
              {ready && shown.length > 0 && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                    <Typography variant="subtitle2">No results</Typography>
                    <Typography variant="body2" color="text.secondary">Change the search text or the state filter.</Typography>
                  </TableCell>
                </TableRow>
              )}
              {ready && rows.map((c) => (
                <TableRow key={c.id} hover>
                  <TableCell><Link component="button" variant="body2" sx={{ textAlign: 'left' }} onClick={() => openDetail(c)}>{c.name}</Link></TableCell>
                  <TableCell><Chip size="small" label={c.status} color={DEMO_COLOR[c.status] || 'default'} /></TableCell>
                  <TableCell>{c.owner}</TableCell>
                  <TableCell>{c.created}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" aria-label={'Actions for ' + c.name} onClick={(e) => setRowMenu({ anchor: e.currentTarget, item: c })}><MoreVertIcon fontSize="small" /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination component="div" count={ready ? filtered.length : 0} page={page} rowsPerPage={10} rowsPerPageOptions={[10]} onPageChange={(_, p) => setPage(p)} />
      </Paper>

      {/* The row menu. One menu for the table: it opens at the button of the row */}
      <Menu anchorEl={rowMenu ? rowMenu.anchor : null} open={!!rowMenu} onClose={() => setRowMenu(null)}>
        <MenuItem onClick={() => rowMenu && openDetail(rowMenu.item)}>★Detail&nbsp;<Num data-k="3" inline /></MenuItem>
        <MenuItem onClick={() => rowMenu && openForm(rowMenu.item)}>★Edit&nbsp;<Num data-k="4" inline /></MenuItem>
      </Menu>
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
// ★ One entry for each menu. built: false is a menu with no prototype yet (it shows a message)
const NAV: { key: string; label: string; built: boolean }[] = [
  { key: 'demo', label: '★Sample menu', built: true },
  // ★ Add the nav item of a new menu here (last in its group)
  { key: 'later', label: '★Menu not built', built: false },
];

function App() {
  const [menu, switchMenu] = useMenu();
  const [toast, setToast] = useState('');
  return (
    <Box sx={{ display: 'flex', flex: 1, minWidth: 0, height: '100%', bgcolor: 'background.default' }}>
      <Box sx={{ width: 208, flexShrink: 0, borderRight: 1, borderColor: 'divider', bgcolor: 'grey.50', overflowY: 'auto' }}>
        <Stack direction="row" spacing={1} sx={{ p: 2, alignItems: 'center' }}>
          <Avatar sx={{ width: 28, height: 28, bgcolor: 'primary.main', fontSize: 14 }}>★S</Avatar>
          <Typography variant="subtitle2">★System name</Typography>
        </Stack>
        <List dense>
          {NAV.map((n) => (
            <ListItemButton key={n.key} selected={menu === n.key}
              onClick={() => (n.built ? switchMenu(n.key) : setToast('No prototype for this menu yet. It comes after the requirement review.'))}>
              <ListItemText primary={n.label} />
            </ListItemButton>
          ))}
        </List>
      </Box>
      {/* The page of a menu scrolls in this box */}
      <Box sx={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
        {menu === 'demo' && <Menu_demo />}
        {/* ★ Add the line of a new menu here: {menu === 'orders' && <Menu_orders />} */}
      </Box>
      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} message={toast} />
    </Box>
  );
}
