# Adapter antd: Ant Design

Ant Design 6 (`antd`), the React components of the Ant Design system.
The page has its runtime inline. It needs no network.

Copy from `adapters/antd/sample-menu.tsx`. It has a list with filters, a row menu, a detail page,
and a create and edit dialog. The general rules of the code are in `references/prototype-code.md`.

## What is in scope

| Name | What it is |
|---|---|
| Each export of `antd` | By its name: `Button`, `Flex`, `Table`, `Modal`, `Form`, `Select`, `Tag`, `theme` |
| `AntApp` | The `App` component of `antd`. The prototype's own `function App()` hides the name `App` |
| 40 icons | By their `antd` names: `PlusOutlined`, `EditOutlined`, `DeleteOutlined`, `MoreOutlined`, `SearchOutlined`. All are in `icons` |
| `React` and its exports | `useState`, `useEffect`, `useMemo`, `useRef`, `Fragment` |
| `Numbered`, `Num`, `useMenu`, `useScenario`, `useReveal` | The helpers of the page |

- To list the icons, type `Object.keys(MeerkatRuntime.scope.icons)` in the browser console of a page.
- An icon that is not in the list is not in the runtime. Use one that is, and name the need in the spec.
- The theme tokens come from `const { token } = theme.useToken();`. Use them for spacing and colours.

## The root

The page mounts `App` inside `ConfigProvider` with the default theme, and inside the `App` of `antd`.
The `App` of `antd` gives `message`, `notification` and `modal` to `AntApp.useApp()`.
A project with its own theme puts its tokens in `adapters/antd/entry.jsx`, then builds the runtime again.

## Which component for which need

| Need | Use |
|---|---|
| Layout | `Flex` with `gap`, `align` and `justify`. `Layout` with `Layout.Sider` and `Layout.Content` for the frame |
| A list | `Table` with `columns`, `dataSource` and `rowKey`, in a `Card` |
| A row menu | `Dropdown` with `menu={{ items }}` and `trigger={['click']}`, on a text `Button` |
| A create or edit form | `Modal` with a `Form layout="vertical"` |
| A form in a side panel | `Drawer` |
| A confirm | `modal.confirm` from `AntApp.useApp()` |
| A state | `Tag` with a `color` |
| A message after an action | `message.success` or `message.info` from `AntApp.useApp()` |
| A text input | `Input`. A select is `Select` with `options` |
| A filter above a list | `Input` with a search icon, and `Select` with an "all" option |
| A page header | `Breadcrumb`, then a `Flex` with `Typography.Title level={4}` and the main `Button` |
| Detail rows | `Descriptions` with `items`, in a `Card` |
| Tabs | `Tabs` with `items` |
| An empty list | `locale={{ emptyText }}` on the `Table`, with `Empty` |
| A notice | `Alert type="info"` |

The preset colours of a `Tag` for a state are `default`, `processing`, `success`, `warning`, `error`.

## Forms that work

| Need | Form |
|---|---|
| Main button | `<Button type="primary" icon={<PlusOutlined />} onClick={...}>Create</Button>` |
| Other buttons | No `type` for a default button. `icon={<EditOutlined />}` puts an icon before the text |
| Icon button | `<Button type="text" size="small" icon={<MoreOutlined />} aria-label="Actions" />` |
| Required field | `<Form.Item label="Name" required validateStatus={bad ? 'error' : undefined} help={bad ? 'Enter a name' : undefined}>` around an `Input` |
| Date | `<DatePicker style={{ width: '100%' }} value={d} onChange={(v) => set(v)} />`. The value is a dayjs object. Compare two dates with `a.format('YYYY-MM-DD')` |
| History | `<Timeline items={rows.map((h) => ({ children: h.when + ' ' + h.who + ': ' + h.what }))} />` |
| Select | `<Select placeholder="Select a state" value={v \|\| undefined} onChange={set} options={[{ value, label }]} />` |
| Search field | `<Input placeholder="Search" allowClear prefix={<SearchOutlined />} value onChange style={{ width: 260 }} />` |
| Row menu | `<Dropdown trigger={['click']} placement="bottomRight" menu={{ items: [{ key, label, onClick }] }}>` |
| Text link | `<Typography.Link onClick={...}>Title</Typography.Link>` |
| Secondary text | `<Typography.Text type="secondary">` |
| Page title | `<Typography.Title level={4} style={{ margin: 0 }}>` |
| State | `<Tag color="success">Active</Tag>` |
| Breadcrumb that goes back | `items={[{ title: 'List', href: '#', onClick: (e) => { e.preventDefault(); back(); } }]}` |
| Detail rows | `<Descriptions column={1} items={[{ key, label, children }]} />` in a `<Card title="...">` |
| Dialog | `<Modal open={!!form} title okText="Save" cancelText="Cancel" onOk={save} onCancel={close}>` |
| Message | `const { message } = AntApp.useApp();`, then `message.success('Saved')` |
| Pages of a list | `pagination={{ current: page, pageSize: 10, showSizeChanger: false, onChange: setPage }}` on the `Table` |
| Empty list | `<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={...} />` in `locale.emptyText` |
| Side navigation | `<Menu mode="inline" selectedKeys={[menu]} items onClick={({ key }) => ...} />` in `<Layout.Sider theme="light">` |
| Spacing | `style={{ padding: token.paddingLG, marginBottom: token.marginLG }}` |
| Number badge in a row menu | `label: <>Detail&nbsp;<Num data-k="3" inline /></>` in an item of `menu.items` |

## Traps

- Do not call `App.useApp()`. In the prototype, `App` is the prototype's own function. Call `AntApp.useApp()`.
- Do not use the static `message` or `Modal.confirm`. They are outside the root, so they do not get the theme.
- Give the `Table` all the rows that the filters keep. With `pagination`, the `Table` slices the pages itself.
- A `Breadcrumb` item with `onClick` and no `href` is plain text. Give it `href: '#'` and call `e.preventDefault()`.
- A `Form.Item` with no `name` does not keep a value. Keep the value in React state. Set `validateStatus` and `help` yourself.
- A top-level name of the prototype hides the `antd` name. A `const theme` hides `theme`, for example.
- `Layout.Sider` is dark by default. Give it `theme="light"` for a light side column.
- A `Modal`, a `Dropdown` and a `message` render on the body. They cover the spec area too. This is expected.
- A headless screenshot catches a `Modal` or a `Dropdown` at the start of its open motion. Then it shows only the mask, or nothing.
  For a screenshot only, wrap the prototype in `<ConfigProvider theme={{ token: { motion: false } }}>`.
  A `message` comes from the root, so it stays invisible in a screenshot even then.
- Write colours as tokens (`token.colorPrimary`, `token.colorSplit`) or as `Tag` colours, not as hex values.

## Take the code to a feature

1. Copy the menu functions and their mock data.
2. Type `protoImports()` in the browser console of the page. It gives the imports from `antd`.
3. Fix that line. Remove `App`: it is the prototype's own function. Add `App as AntApp`. Add `theme` if the code uses `theme.useToken`.
4. Import the icons by name: `import { PlusOutlined } from '@ant-design/icons';`.
5. Remove `Numbered` and `Num`. Keep their children. Replace `useMenu` with the routes of the product.

## Read more

- The documentation: https://ant.design/ . Each component page shows its props and its API table.
- The tokens of the theme: https://ant.design/docs/react/customize-theme .
