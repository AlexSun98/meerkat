/* The sample menu of the antd adapter: Ant Design components.
   build-offline.js puts this code into the protoTpl of the skeleton. See components.md. */

/* ---------- ★Sample menu: mock data (write one more set like this for a new menu; put a prefix on the names) ---------- */
type DemoItem = { id: string; name: string; status: string; owner: string; created: string; remark: string };
const DEMO_FIRST: DemoItem[] = [
  { id: '★PRE-2026-0001', name: '★Bluewattle Trading', status: '★Option 1', owner: '★Maya Ellis', created: '2026-09-28', remark: '★Asked for a call next week about the renewal' },
  // ★ Add rows until there are 8 to 10. Use realistic, made-up business data for the user's market
];
const DEMO_STATES = ['★Option 1', '★Option 2'];
// ★ The colour of each state, as a Tag color: 'default' | 'processing' | 'success' | 'warning' | 'error'
const DEMO_COLOR: Record<string, string> = { '★Option 1': 'success', '★Option 2': 'default' };

/* =====================================================================================
   Menu: ★Sample menu (list, detail page, create and edit dialog)
   ===================================================================================== */
type DemoForm = { id: string; name: string; status: string; editing: boolean; invalid: { name: boolean; status: boolean } };

function Menu_demo() {
  const { message } = AntApp.useApp();
  const { token } = theme.useToken();
  const [list, setList] = useState(DEMO_FIRST);
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [curId, setCurId] = useState(DEMO_FIRST[0].id);
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<DemoForm | null>(null);
  // The screen state that the State select of the page shows: 'default', or a Screen states row with In prototype = Yes
  const sc = useScenario();
  const shown = sc === 'empty' ? [] : list;

  const k = keyword.trim().toLowerCase();
  const filtered = sc === 'no-results' || sc === 'error' ? [] : shown.filter((c) => (!k || (c.name + ' ' + c.owner).toLowerCase().includes(k)) && (status === 'all' || c.status === status));
  const cur = list.find((c) => c.id === curId) || list[0];

  const openDetail = (c: DemoItem) => { setCurId(c.id); setView('detail'); };
  const openForm = (c: DemoItem | null) => setForm({ id: c ? c.id : '', name: c ? c.name : '', status: c ? c.status : '', editing: !!c, invalid: { name: false, status: false } });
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
      message.success('Saved');
    } else {
      const id = '★PRE-2026-' + (1001 + list.length);
      setList((all) => [{ id, name: form.name, status: form.status, owner: '', created: new Date().toISOString().slice(0, 10), remark: '' }, ...all]);
      message.success('Created. It is the first row of the list.');
    }
    setForm(null);
  };

  // The create and edit dialog. The message after an action comes from AntApp.useApp()
  const dialog = (
    <Modal open={!!form} title={form && form.editing ? 'Edit ★item' : 'Create ★item'} okText="Save" cancelText="Cancel"
      onOk={save} onCancel={() => setForm(null)} width={420}>
      {form && (
        <Form layout="vertical">
          <Form.Item label="★Field name" required validateStatus={form.invalid.name ? 'error' : undefined} help={form.invalid.name ? '★Enter 2 to 20 characters' : undefined}>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Form.Item>
          <Form.Item label="State" required validateStatus={form.invalid.status ? 'error' : undefined} help={form.invalid.status ? 'Select a state' : undefined}>
            <Select placeholder="Select a state" value={form.status || undefined} onChange={(v) => setForm({ ...form, status: v })}
              options={DEMO_STATES.map((s) => ({ value: s, label: s }))} />
          </Form.Item>
        </Form>
      )}
    </Modal>
  );

  /* ----- The detail page ----- */
  if (view === 'detail') {
    return (
      <div style={{ padding: token.paddingLG }}>
        <Breadcrumb style={{ marginBottom: token.marginXS }} items={[
          { title: '★Group name' },
          { title: '★Sample menu', href: '#', onClick: (e) => { e.preventDefault(); setView('list'); } },
          { title: cur.name },
        ]} />
        <Flex justify="space-between" align="center" style={{ marginBottom: token.marginLG }}>
          <Flex align="center" gap="small">
            <Typography.Title level={4} style={{ margin: 0 }}>{cur.name}</Typography.Title>
            <Tag color={DEMO_COLOR[cur.status] || 'default'}>{cur.status}</Tag>
          </Flex>
          <Numbered data-k="4"><Button icon={<EditOutlined />} onClick={() => openForm(cur)}>Edit</Button></Numbered>
        </Flex>
        <Numbered data-k="3" side="left" block>
          <Card title="Basic information">
            <Descriptions column={1} items={[
              { key: 'id', label: '★ID', children: cur.id },
              { key: 'name', label: '★Field', children: cur.name },
              { key: 'status', label: 'State', children: <Tag color={DEMO_COLOR[cur.status] || 'default'}>{cur.status}</Tag> },
              { key: 'owner', label: 'Owner', children: cur.owner || '-' },
              { key: 'created', label: 'Created', children: cur.created },
              { key: 'remark', label: 'Notes', children: cur.remark || '-' },
            ]} />
          </Card>
        </Numbered>
        {dialog}
      </div>
    );
  }

  /* ----- The list page ----- */
  // A column's width is the same for the header and each row. The Actions column has the row menu
  const columns = [
    { title: '★Column 1', dataIndex: 'name', key: 'name', render: (v: string, c: DemoItem) => <Typography.Link onClick={() => openDetail(c)}>{v}</Typography.Link> },
    { title: 'State', dataIndex: 'status', key: 'status', width: 128, render: (v: string) => <Tag color={DEMO_COLOR[v] || 'default'}>{v}</Tag> },
    { title: '★Column 3', dataIndex: 'owner', key: 'owner' },
    { title: 'Created', dataIndex: 'created', key: 'created', width: 120 },
    {
      title: 'Actions', key: 'actions', width: 80, align: 'right' as const,
      render: (_: any, c: DemoItem) => (
        <Dropdown trigger={['click']} placement="bottomRight" menu={{
          items: [
            { key: 'detail', label: <>★Detail&nbsp;<Num data-k="3" inline /></>, onClick: () => openDetail(c) },
            { key: 'edit', label: <>★Edit&nbsp;<Num data-k="4" inline /></>, onClick: () => openForm(c) },
          ],
        }}>
          <Button type="text" size="small" icon={<MoreOutlined />} aria-label={'Actions for ' + c.name} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div style={{ padding: token.paddingLG }}>
      {/* The page header: breadcrumbs, then the title with the main action */}
      <Breadcrumb style={{ marginBottom: token.marginXS }} items={[{ title: '★Group name' }, { title: '★Sample menu' }]} />
      <Flex justify="space-between" align="center" style={{ marginBottom: token.marginLG }}>
        <Typography.Title level={4} style={{ margin: 0 }}>★Sample menu</Typography.Title>
        <Numbered data-k="2"><Button type="primary" icon={<PlusOutlined />} onClick={() => openForm(null)}>★Main action</Button></Numbered>
      </Flex>

      <Card>
        {/* The filters */}
        <Numbered data-k="1" side="left" block>
          <Flex gap="small" align="center" style={{ marginBottom: token.marginMD }}>
            <Input placeholder="★Filter hint" allowClear prefix={<SearchOutlined />} value={keyword} style={{ width: 260 }}
              onChange={(e) => { setKeyword(e.target.value); setPage(1); }} />
            <Select value={status} style={{ width: 180 }} onChange={(v) => { setStatus(v); setPage(1); }}
              options={[{ value: 'all', label: 'State: all' }, ...DEMO_STATES.map((s) => ({ value: s, label: s }))]} />
            <div style={{ flex: 1 }} />
            <Button onClick={() => { setKeyword(''); setStatus('all'); setPage(1); message.info('The filters are clear'); }}>Reset</Button>
          </Flex>
        </Numbered>

        {/* The table. It shows 10 rows a page and slices the rows itself. Load failed shows an error in its place */}
        {sc === 'error' ? (
          <Alert type="error" showIcon message="Could not load the ★items" description="Check the connection, then try again."
            action={<Button size="small" onClick={() => message.info('Loading the list again')}>Try again</Button>} />
        ) : (
        <Table rowKey="id" size="middle" columns={columns} dataSource={filtered} loading={sc === 'loading'}
          pagination={{ current: page, pageSize: 10, showSizeChanger: false, onChange: setPage }}
          locale={{
            emptyText: shown.length === 0 ? (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={
                <Flex vertical>
                  <Typography.Text strong>No ★items yet</Typography.Text>
                  <Typography.Text type="secondary">Create the first ★item to see it here.</Typography.Text>
                </Flex>
              }>
                <Button icon={<PlusOutlined />} onClick={() => openForm(null)}>★Main action</Button>
              </Empty>
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={
                <Flex vertical>
                  <Typography.Text strong>No results</Typography.Text>
                  <Typography.Text type="secondary">Change the search text or the state filter.</Typography.Text>
                </Flex>
              } />
            ),
          }} />
        )}
      </Card>
      {dialog}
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
  const { message } = AntApp.useApp();
  const { token } = theme.useToken();
  return (
    <Layout hasSider style={{ flex: 1, minWidth: 0, height: '100%' }}>
      <Layout.Sider theme="light" width={208} style={{ overflowY: 'auto', borderInlineEnd: '1px solid ' + token.colorSplit }}>
        <Flex align="center" gap="small" style={{ padding: token.padding }}>
          <Avatar shape="square" size="small" style={{ backgroundColor: token.colorPrimary }}>★S</Avatar>
          <Typography.Text strong>★System name</Typography.Text>
        </Flex>
        <Menu mode="inline" selectedKeys={[menu]} style={{ borderInlineEnd: 0 }}
          items={NAV.map((n) => ({ key: n.key, label: n.label }))}
          onClick={({ key }) => {
            const n = NAV.find((x) => x.key === key);
            if (n && n.built) switchMenu(key);
            else message.info('No prototype for this menu yet. It comes after the requirement review.');
          }} />
      </Layout.Sider>
      {/* The page of a menu scrolls in this box */}
      <Layout.Content style={{ minWidth: 0, overflowY: 'auto' }}>
        {menu === 'demo' && <Menu_demo />}
        {/* ★ Add the line of a new menu here: {menu === 'orders' && <Menu_orders />} */}
      </Layout.Content>
    </Layout>
  );
}
