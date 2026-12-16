/* The sample menu of the shadcn adapter: shadcn/ui components and Tailwind classes.
   build-offline.js puts this code into the protoTpl of the skeleton. See components.md. */

/* ---------- ★Sample menu: mock data (write one more set like this for a new menu; put a prefix on the names) ---------- */
type DemoItem = { id: string; name: string; status: string; owner: string; created: string; remark: string };
const DEMO_FIRST: DemoItem[] = [
  { id: '★PRE-2026-0001', name: '★Bluewattle Trading', status: '★Option 1', owner: '★Maya Ellis', created: '2026-09-28', remark: '★Asked for a call next week about the renewal' },
  // ★ Add rows until there are 8 to 10. Use realistic, made-up business data for the user's market
];
const DEMO_STATES = ['★Option 1', '★Option 2'];
// ★ The look of each state, as a Badge variant: 'default' | 'secondary' | 'destructive' | 'outline'
const DEMO_VARIANT: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = { '★Option 1': 'default', '★Option 2': 'secondary' };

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
  // The screen state that the State select of the page shows: 'default', or a Screen states row with In prototype = Yes
  const sc = useScenario();
  const ready = sc !== 'loading' && sc !== 'error';
  const shown = sc === 'empty' ? [] : list;

  const k = keyword.trim().toLowerCase();
  const filtered = sc === 'no-results' ? [] : shown.filter((c) => (!k || (c.name + ' ' + c.owner).toLowerCase().includes(k)) && (status === 'all' || c.status === status));
  const rows = filtered.slice(page * 10, page * 10 + 10);
  const cur = list.find((c) => c.id === curId) || list[0];

  const openDetail = (c: DemoItem) => { setCurId(c.id); setView('detail'); };
  const openForm = (c: DemoItem | null) => { setForm({ id: c ? c.id : '', name: c ? c.name : '', status: c ? c.status : '', editing: !!c, invalid: { name: false, status: false } }); };
  // Functions 3 and 4 show on the detail page. The function bar and the spec cards open it with these steps
  useReveal({
    home: () => { setForm(null); setView('list'); },
    3: () => { setForm(null); openDetail(DEMO_FIRST[0]); },
    4: () => { setForm(null); openDetail(DEMO_FIRST[0]); },
  });
  const save = () => {
    if (!form) return;
    const invalid = { name: !(form.name.length >= 2 && form.name.length <= 20), status: !form.status };
    if (invalid.name || invalid.status) { setForm({ ...form, invalid }); return; }
    if (form.editing) {
      setList((all) => all.map((c) => (c.id === form.id ? { ...c, name: form.name, status: form.status } : c)));
      toast('Saved');
    } else {
      const id = '★PRE-2026-' + (1001 + list.length);
      setList((all) => [{ id, name: form.name, status: form.status, owner: '', created: new Date().toISOString().slice(0, 10), remark: '' }, ...all]);
      toast('Created. It is the first row of the list.');
    }
    setForm(null);
  };

  // The create and edit dialog. The messages after an action are toasts (toast('Saved')).
  const overlays = (
    <Dialog open={!!form} onOpenChange={(open) => { if (!open) setForm(null); }}>
      <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{form && form.editing ? 'Edit ★item' : 'Create ★item'}</DialogTitle>
        </DialogHeader>
        {form && (
          <div className="grid gap-3">
            <div className="grid gap-2">
              <Label htmlFor="demo-name">★Field name <span className="text-destructive">*</span></Label>
              <Input id="demo-name" value={form.name} aria-invalid={form.invalid.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <p className="min-h-5 text-sm text-destructive">{form.invalid.name ? '★Enter 2 to 20 characters' : ''}</p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="demo-state">State <span className="text-destructive">*</span></Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                <SelectTrigger id="demo-state" className="w-full" aria-invalid={form.invalid.status}><SelectValue placeholder="Select a state" /></SelectTrigger>
                <SelectContent>
                  {DEMO_STATES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
              <p className="min-h-5 text-sm text-destructive">{form.invalid.status ? 'Select a state' : ''}</p>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => setForm(null)}>Cancel</Button>
          <Button onClick={save}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  /* ----- The detail page ----- */
  if (view === 'detail') {
    return (
      <div className="p-6">
        <Breadcrumb className="mb-2">
          <BreadcrumbList>
            <BreadcrumbItem>★Group name</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink asChild><button type="button" onClick={() => setView('list')}>★Sample menu</button></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{cur.name}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{cur.name}</h1>
            <Badge variant={DEMO_VARIANT[cur.status] || 'outline'}>{cur.status}</Badge>
          </div>
          <Numbered data-k="4"><Button variant="outline" size="sm" onClick={() => openForm(cur)}><Pencil />Edit</Button></Numbered>
        </div>
        <Numbered data-k="3" side="left" block>
          <Card>
            <CardHeader><CardTitle>Basic information</CardTitle></CardHeader>
            <CardContent className="grid gap-3 text-sm">
              {[['★ID', cur.id], ['★Field', cur.name], ['Owner', cur.owner || '-'], ['Created', cur.created], ['Notes', cur.remark || '-']].map(([label, value]) => (
                <div key={label} className="flex gap-4">
                  <div className="w-30 shrink-0 text-muted-foreground">{label}</div>
                  <div>{value}</div>
                </div>
              ))}
              <div className="flex items-center gap-4">
                <div className="w-30 shrink-0 text-muted-foreground">State</div>
                <Badge variant={DEMO_VARIANT[cur.status] || 'outline'}>{cur.status}</Badge>
              </div>
            </CardContent>
          </Card>
        </Numbered>
        {overlays}
      </div>
    );
  }

  /* ----- The list page ----- */
  return (
    <div className="p-6">
      {/* The page header: breadcrumbs, then the title with the main action */}
      <Breadcrumb className="mb-2">
        <BreadcrumbList>
          <BreadcrumbItem>★Group name</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>★Sample menu</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">★Sample menu</h1>
        <Numbered data-k="2"><Button size="sm" onClick={() => openForm(null)}><Plus />★Main action</Button></Numbered>
      </div>

      {/* The filters */}
      <Numbered data-k="1" side="left" block>
        <div className="mb-4 flex items-center gap-3">
          <div className="relative w-64">
            <Search className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
            <Input className="pl-8" placeholder="★Filter hint" value={keyword} onChange={(e) => { setKeyword(e.target.value); setPage(0); }} />
          </div>
          <Select value={status} onValueChange={(v) => { setStatus(v); setPage(0); }}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">State: all</SelectItem>
              {DEMO_STATES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="flex-1" />
          <Button variant="ghost" onClick={() => { setKeyword(''); setStatus('all'); setPage(0); toast('The filters are clear'); }}>Reset</Button>
        </div>
      </Numbered>

      {/* The table */}
      <div className="rounded-md border">
        <Table aria-label="★Sample menu">
          <TableHeader>
            <TableRow>
              <TableHead>★Column 1</TableHead>
              <TableHead className="w-32">State</TableHead>
              <TableHead>★Column 3</TableHead>
              <TableHead className="w-30">Created</TableHead>
              <TableHead className="w-20 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sc === 'loading' && [0, 1, 2, 3, 4].map((i) => (
              <TableRow key={i}>{[0, 1, 2, 3, 4].map((j) => <TableCell key={j}><div className="h-4 w-full animate-pulse rounded bg-muted" /></TableCell>)}</TableRow>
            ))}
            {sc === 'error' && (
              <TableRow>
                <TableCell colSpan={5} className="p-4">
                  <Alert variant="destructive">
                    <TriangleAlert />
                    <AlertTitle>Could not load the ★items</AlertTitle>
                    <AlertDescription>
                      Check the connection, then try again.
                      <Button variant="outline" size="sm" className="mt-2" onClick={() => toast('Loading the list again')}>Try again</Button>
                    </AlertDescription>
                  </Alert>
                </TableCell>
              </TableRow>
            )}
            {ready && shown.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-40 text-center">
                  <div className="font-medium">No ★items yet</div>
                  <div className="mb-3 text-muted-foreground">Create the first ★item to see it here.</div>
                  <Button variant="outline" size="sm" onClick={() => openForm(null)}><Plus />★Main action</Button>
                </TableCell>
              </TableRow>
            )}
            {ready && shown.length > 0 && rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center">
                  <div className="font-medium">No results</div>
                  <div className="text-muted-foreground">Change the search text or the state filter.</div>
                </TableCell>
              </TableRow>
            )}
            {ready && rows.map((c) => (
              <TableRow key={c.id}>
                <TableCell><Button variant="link" className="h-auto p-0" onClick={() => openDetail(c)}>{c.name}</Button></TableCell>
                <TableCell><Badge variant={DEMO_VARIANT[c.status] || 'outline'}>{c.status}</Badge></TableCell>
                <TableCell>{c.owner}</TableCell>
                <TableCell>{c.created}</TableCell>
                <TableCell className="text-right">
                  {/* The row menu: it opens at the button of the row */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm" aria-label={'Actions for ' + c.name}><MoreHorizontal /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => openDetail(c)}><Eye />★Detail <Num data-k="3" inline /></DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => openForm(c)}><Pencil />★Edit <Num data-k="4" inline /></DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pages of 10 rows */}
      <div className="flex items-center justify-end gap-2 py-4">
        <span className="mr-2 text-sm text-muted-foreground">
          {filtered.length === 0 ? '0 rows' : (page * 10 + 1) + '-' + Math.min(filtered.length, page * 10 + 10) + ' of ' + filtered.length}
        </span>
        <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
        <Button variant="outline" size="sm" disabled={(page + 1) * 10 >= filtered.length} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
      {overlays}
    </div>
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
  return (
    <div className="flex h-full min-w-0 flex-1 bg-background">
      <aside className="w-52 shrink-0 overflow-y-auto border-r bg-muted/40">
        <div className="flex items-center gap-2 p-4">
          <Avatar className="size-7"><AvatarFallback className="bg-primary text-xs text-primary-foreground">★S</AvatarFallback></Avatar>
          <span className="text-sm font-semibold">★System name</span>
        </div>
        <nav className="grid gap-1 px-2">
          {NAV.map((n) => (
            <Button key={n.key} variant={menu === n.key ? 'secondary' : 'ghost'} size="sm" className="w-full justify-start"
              onClick={() => (n.built ? switchMenu(n.key) : toast('No prototype for this menu yet. It comes after the requirement review.'))}>
              {n.label}
            </Button>
          ))}
        </nav>
      </aside>
      {/* The page of a menu scrolls in this box */}
      <main className="min-w-0 flex-1 overflow-y-auto">
        {menu === 'demo' && <Menu_demo />}
        {/* ★ Add the line of a new menu here: {menu === 'orders' && <Menu_orders />} */}
      </main>
    </div>
  );
}
