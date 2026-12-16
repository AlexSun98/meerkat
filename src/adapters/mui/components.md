# Adapter mui: Material UI

Material UI 9 (`@mui/material`), the React components of Material Design.
The page has its runtime inline. It needs no network.

Copy from `adapters/mui/sample-menu.tsx`. It has a list with filters, a row menu, a detail page,
and a create and edit dialog. The general rules of the code are in `references/prototype-code.md`.

## What is in scope

| Name | What it is |
|---|---|
| Each export of `@mui/material` | By its name: `Button`, `Stack`, `Table`, `Dialog`, `TextField`, `Chip`, `Snackbar` |
| 40 icons | As `<Name>Icon`: `AddIcon`, `EditIcon`, `DeleteIcon`, `MoreVertIcon`, `SearchIcon`. All are in `icons` |
| `createTheme` | From `@mui/material/styles` |
| `React` and its exports | `useState`, `useEffect`, `useMemo`, `useRef`, `Fragment` |
| `Numbered`, `Num`, `useMenu`, `useScenario`, `useReveal` | The helpers of the page |

- To list the icons, type `Object.keys(MeerkatRuntime.scope.icons)` in the browser console of a page.
- An icon that is not in the list is not in the runtime. Use one that is, and name the need in the spec.
- `Link` is the Material `Link`. With `component="button"` it is a text link that runs `onClick`.

## The root

The page mounts `App` inside `ThemeProvider` with the default theme, and `ScopedCssBaseline`.
The base styles of Material apply inside the frame of the prototype only.
A project with its own theme changes `createTheme()` in `adapters/mui/entry.jsx`, then builds the runtime again.

## Which component for which need

| Need | Use |
|---|---|
| Layout | `Box` and `Stack`, with `sx` |
| A list | `Table` in a `TableContainer` in a `Paper variant="outlined"`. `TablePagination` under it |
| A row menu | One `Menu` for the table, opened at the `IconButton` of the row |
| A create or edit form | `Dialog` with `DialogTitle`, `DialogContent`, `DialogActions` |
| A form in a side panel | `Drawer anchor="right"` |
| A confirm | `Dialog` with two buttons |
| A state | `Chip size="small"` with a `color` |
| A message after an action | `Snackbar` with a `message`, open while a state has a text |
| A text input | `TextField size="small"`. A select is `TextField select` with `MenuItem` children |
| A filter above a list | `TextField` with a search icon, and `TextField select` with an "all" item |
| A page header | `Breadcrumbs`, then a row with `Typography variant="h5"` and the main `Button` |
| Tabs | `Tabs` and `Tab`, with the value in state |
| An empty list | One `TableRow` with a `TableCell colSpan` and two lines of text |
| A notice | `Alert severity="info"` |

The colours of a `Chip` are `default`, `primary`, `info`, `success`, `warning`, `error`.

## Forms that work

| Need | Form |
|---|---|
| Main button | `<Button variant="contained" size="small" startIcon={<AddIcon />}>Create</Button>` |
| Other buttons | `variant="outlined"`, or no variant for a text button |
| Icon button | `<IconButton size="small" aria-label="Actions"><MoreVertIcon fontSize="small" /></IconButton>` |
| Required field | `<TextField label="Name" required size="small" error={bad} helperText={bad ? 'Enter a name' : ' '} />` |
| Select | `<TextField select label="State" size="small" value={v} onChange={(e) => set(e.target.value)}>{...<MenuItem value>}</TextField>` |
| Search field | `slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}` |
| Row menu | `<Menu anchorEl={anchor} open={!!anchor} onClose>`, with `<MenuItem onClick>` |
| Text link | `<Link component="button" variant="body2" onClick={...}>Title</Link>` |
| Secondary text | `<Typography variant="body2" color="text.secondary">` |
| Detail rows | A `Stack` of rows: a label `Typography` with a fixed `width` in `sx`, then the value |
| Date | `<TextField type="date" label="From date" size="small" value={iso} onChange={(e) => set(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />`. The value is a `YYYY-MM-DD` text, so two dates compare as text |
| Yes or no | `TextField select` with two `MenuItem` values, or a `Switch` in a `FormControlLabel` |
| History | A `Table size="small"` with When, Who and What columns, newest first |
| Snackbar | `<Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} message={toast} />` |
| Pages of a list | `<TablePagination component="div" count page rowsPerPage={10} rowsPerPageOptions={[10]} onPageChange />`. Slice the rows yourself |
| Number badge in a menu item | `<MenuItem onClick>Detail&nbsp;<Num data-k="3" inline /></MenuItem>` |

## Traps

- Material UI 9 has no layout props on `Box`, `Stack` and `Typography` (the "system props").
  `alignItems`, `justifyContent`, `p` or `mt` as props do nothing. Put them in `sx`: `sx={{ alignItems: 'center' }}`.
  `direction` and `spacing` of `Stack` are its own props and work.
- A `Link component="button"` centres its text. In a table cell add `sx={{ textAlign: 'left' }}`.
- Material UI has no date picker in `@mui/material`. Use `TextField type="date"`.
- Give `helperText={' '}` to a field with no message. Then the dialog does not jump when a message shows.
- A `Menu`, a `Dialog` and a `Snackbar` render on the body. They cover the spec area too. This is expected.
- Write colours as theme names (`text.secondary`, `divider`, `primary.main`), not as hex values.

## Take the code to a feature

1. Copy the menu functions and their mock data.
2. Type `protoImports()` in the browser console of the page. It gives the imports from `@mui/material`.
3. Import each icon from its own file: `AddIcon` is `import AddIcon from '@mui/icons-material/Add';`.
4. Remove `Numbered` and `Num`. Keep their children. Replace `useMenu` with the routes of the product.

## Read more

- The documentation: https://mui.com/material-ui/ . Each component page shows its props.
