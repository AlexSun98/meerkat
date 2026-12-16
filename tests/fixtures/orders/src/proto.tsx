/* Orders admin: the prototype code of the test fixture. No import lines. The components of Material UI are in scope by their names. */

type Order = { id: string; customer: string; reference: string; total: number; status: string; created: string };

const ORDERS_ROWS: Order[] = [
  { id: 'SO-10482', customer: 'Harbourview Dental Group', reference: 'PO 7731-B', total: 1284.5, status: 'Confirmed', created: '2026-11-18' },
  { id: 'SO-10483', customer: 'Kestrel Freight Pty Ltd', reference: '', total: 96.2, status: 'Draft', created: '2026-11-19' },
  { id: 'SO-10486', customer: 'Northgate Community Pharmacy and Wellness Centre', reference: 'NG-2026-118', total: 23417.85, status: 'Shipped', created: '2026-11-21' },
  { id: 'SO-10490', customer: 'Plover Street Bakery', reference: 'Weekly flour', total: 0, status: 'Draft', created: '2026-11-24' },
];
const ORDERS_COLOR: Record<string, any> = { Draft: 'default', Confirmed: 'info', Shipped: 'success' };
const ordersMoney = (n: number) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(n);

function Menu_orders() {
  const sc = useScenario();
  const [rows, setRows] = useState(ORDERS_ROWS);
  const [keyword, setKeyword] = useState('');
  const [form, setForm] = useState<{ customer: string; reference: string; invalid: boolean } | null>(null);
  const [toast, setToast] = useState('');
  const [open, setOpen] = useState<Order | null>(null);
  const [status, setStatus] = useState('all');
  // Function 3 is in the drawer of a row. The function bar and the spec cards open it with this step
  useReveal({ home: () => { setOpen(null); setForm(null); }, 3: () => { setForm(null); setOpen(rows[0]); } });

  const k = (sc === 'no-results' ? 'zz-no-match' : keyword).trim().toLowerCase();
  const source = sc === 'empty' ? [] : rows;
  const shown = source.filter((r) => (!k || (r.customer + ' ' + r.reference).toLowerCase().includes(k)) && (status === 'all' || r.status === status));

  const save = () => {
    if (!form) return;
    if (!form.customer.trim()) { setForm({ ...form, invalid: true }); return; }
    const id = 'SO-' + (10491 + rows.length);
    setRows([{ id, customer: form.customer.trim(), reference: form.reference.trim(), total: 0, status: 'Draft', created: '2026-12-01' }, ...rows]);
    setForm(null);
    setToast('Order created');
  };

  let body;
  if (sc === 'loading') body = <LinearProgress aria-label="Loading orders" />;
  else if (sc === 'error') body = (
    <Alert severity="error" action={<Button color="inherit" size="small">Try again</Button>}>The orders did not load. Check the connection, then try again.</Alert>
  );
  else if (shown.length === 0) body = (
    <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        {source.length === 0 ? 'No orders yet. Create the first order.' : 'No orders match the search. Clear the search to see all orders.'}
      </Typography>
    </Paper>
  );
  else body = (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small" aria-label="Orders">
        <TableHead>
          <TableRow>
            <TableCell>Order</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Reference</TableCell>
            <TableCell align="right">Total</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Created</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {shown.map((r) => (
            <TableRow key={r.id} hover onClick={() => setOpen(r)}>
              <TableCell>{r.id}</TableCell>
              <TableCell>{r.customer}</TableCell>
              <TableCell>{r.reference || '-'}</TableCell>
              <TableCell align="right" sx={{ fontVariantNumeric: 'tabular-nums' }}>{ordersMoney(r.total)}</TableCell>
              <TableCell><Chip size="small" label={r.status} color={ORDERS_COLOR[r.status] || 'default'} /></TableCell>
              <TableCell>{r.created}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h5">Orders</Typography>
        <Numbered data-k="2">
          <Button variant="contained" size="small" onClick={() => setForm({ customer: '', reference: '', invalid: false })}>Create order</Button>
        </Numbered>
      </Stack>
      <Numbered data-k="1" block>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2}>
            <TextField size="small" placeholder="Search customer or reference" value={keyword} sx={{ width: 320 }} onChange={(e) => setKeyword(e.target.value)} />
            <TextField select size="small" label="Status" value={status} sx={{ width: 180 }} onChange={(e) => setStatus(e.target.value)}>
              <MenuItem value="all">All statuses</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
              <MenuItem value="Confirmed">Confirmed</MenuItem>
            </TextField>
          </Stack>
          {body}
        </Stack>
      </Numbered>
      <Dialog open={!!form} onClose={() => setForm(null)} fullWidth maxWidth="xs">
        <DialogTitle>Create order</DialogTitle>
        <DialogContent>
          {form && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField label="Customer" required size="small" value={form.customer} error={form.invalid}
                helperText={form.invalid ? 'Enter the customer' : ' '} onChange={(e) => setForm({ ...form, customer: e.target.value })} />
              <TextField label="Reference" size="small" value={form.reference} helperText="Optional. Up to 40 characters"
                slotProps={{ htmlInput: { maxLength: 40 } }} onChange={(e) => setForm({ ...form, reference: e.target.value })} />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setForm(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Create</Button>
        </DialogActions>
      </Dialog>
      <Drawer anchor="right" open={!!open} onClose={() => setOpen(null)}>
          {open && (
            <Box sx={{ p: 3, width: 360 }}>
              <Typography variant="h6">{open.id}<Num data-k="3" inline /></Typography>
              <Chip size="small" label={open.status} color={ORDERS_COLOR[open.status] || 'default'} />
              <Typography sx={{ mt: 2 }}>{ordersMoney(open.total)}</Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Button variant="contained" size="small" onClick={() => setOpen(null)}>Confirm</Button>
                <Button size="small" onClick={() => setOpen(null)}>Cancel</Button>
              </Stack>
            </Box>
          )}
      </Drawer>
      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} message={toast} />
    </Box>
  );
}

const REPORT_WEEKS = [
  { week: 'Week 1', total: 18240.35 },
  { week: 'Week 2', total: 22917.8 },
  { week: 'Week 3', total: 15402.15 },
  { week: 'Week 4', total: 26310.6 },
];

function Menu_reports() {
  const sc = useScenario();
  const [target, setTarget] = useState(85000);
  const [edit, setEdit] = useState<{ value: string; invalid: boolean } | null>(null);
  const weeks = sc === 'empty' ? [] : REPORT_WEEKS;
  const max = Math.max(target / 4, ...weeks.map((w) => w.total));

  const save = () => {
    if (!edit) return;
    const n = Number(edit.value);
    if (!(n > 0)) { setEdit({ ...edit, invalid: true }); return; }
    setTarget(n);
    setEdit(null);
  };

  let body;
  if (sc === 'loading') body = <LinearProgress aria-label="Loading the totals" />;
  else if (sc === 'error') body = <Alert severity="error" action={<Button color="inherit" size="small">Try again</Button>}>The totals did not load. Try again.</Alert>;
  else if (weeks.length === 0) body = <Typography variant="body2" color="text.secondary">No orders this month.</Typography>;
  else body = (
    <Stack spacing={1}>
      {weeks.map((w) => (
        <Stack key={w.week} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography variant="body2" sx={{ width: 64 }}>{w.week}</Typography>
          <LinearProgress variant="determinate" value={(w.total / max) * 100} sx={{ flex: 1 }} />
          <Typography variant="body2" sx={{ width: 96, textAlign: 'right' }}>{ordersMoney(w.total)}</Typography>
        </Stack>
      ))}
    </Stack>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" spacing={1} sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h5">Sales report</Typography>
        <Stack direction="row" spacing={1}>
          <Numbered data-k="2">
            <Button size="small" onClick={() => setEdit({ value: String(target), invalid: false })}>Edit target</Button>
          </Numbered>
          <Numbered data-k="3">
            <Button size="small">Export</Button>
          </Numbered>
        </Stack>
      </Stack>
      <Numbered data-k="1" block>
        <Card variant="outlined" sx={{ p: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Month total. Target: {ordersMoney(target)}</Typography>
          {body}
        </Card>
      </Numbered>
      <Dialog open={!!edit} onClose={() => setEdit(null)} fullWidth maxWidth="xs">
        <DialogTitle>Edit target</DialogTitle>
        <DialogContent>
          {edit && (
            <TextField label="Target" required size="small" sx={{ mt: 1 }} value={edit.value} error={edit.invalid}
              helperText={edit.invalid ? 'Enter a target above 0' : ' '} onChange={(e) => setEdit({ value: e.target.value, invalid: false })} />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function App() {
  const [menu, switchMenu] = useMenu();
  return (
    <Box sx={{ height: '100%', overflowY: 'auto', bgcolor: 'background.default' }}>
      <Stack direction="row" spacing={1} sx={{ p: 1, borderBottom: 1, borderColor: 'divider' }}>
        <Button size="small" variant={menu === 'reports' ? 'text' : 'contained'} onClick={() => switchMenu('orders')}>Orders</Button>
        <Button size="small" variant={menu === 'reports' ? 'contained' : 'text'} onClick={() => switchMenu('reports')}>Sales report</Button>
      </Stack>
      {menu === 'reports' ? <Menu_reports /> : <Menu_orders />}
    </Box>
  );
}
