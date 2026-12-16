# Adapter shadcn: shadcn/ui

shadcn/ui, style `new-york-v4`, with the neutral theme in light mode.
shadcn/ui is not a package. Its components are source files in `adapters/shadcn/components/`.
They use Radix (`radix-ui`), `class-variance-authority`, `lucide-react`, `sonner` and Tailwind CSS v4.
The runtime has the Tailwind v4 browser compiler. It makes the CSS for the classes on the page.
The page has its runtime inline. It needs no network.

Copy from `adapters/shadcn/sample-menu.tsx`. It has a list with filters, a row menu, a detail page,
and a create and edit dialog. The general rules of the code are in `references/prototype-code.md`.

## What is in scope

| Name | What it is |
|---|---|
| Each export of the 18 component files | By its name: `Button`, `Badge`, `Card`, `Input`, `Label`, `Select`, `Table`, `Dialog`, `DropdownMenu`, `Tabs`, `Textarea`, `Checkbox`, `Separator`, `Breadcrumb`, `Sheet`, `Alert`, `Avatar`, `Toaster`, and their parts (`DialogContent`, `SelectItem`) |
| 39 icons of `lucide-react` | By their lucide names: `Plus`, `Pencil`, `Trash2`, `MoreHorizontal`, `Search`, `Eye`. All are in `icons` |
| `toast` | From `sonner`. `toast('Saved')` shows a message |
| `cn` | From `lib/utils.ts`. It joins class names and removes the Tailwind classes that conflict |
| `React` and its exports | `useState`, `useEffect`, `useMemo`, `useRef`, `Fragment` |
| `Numbered`, `Num`, `useMenu`, `useScenario`, `useReveal` | The helpers of the page |

- To list the icons, type `Object.keys(MeerkatRuntime.scope.icons)` in the browser console of a page.
- An icon that is not in the list is not in the runtime. Use one that is, and name the need in the spec.
- Use Tailwind classes freely in the prototype. The compiler makes each class when it shows on the page.
- Do not give a state the name `toast` or `cn`. The state then hides the function.

## The root

The page mounts `App`, then the `Toaster` of sonner at the bottom center of the window.
The theme is in `adapters/shadcn/theme.css`: the colour variables, the `@theme inline` mapping and the base styles.
`init()` in `entry.jsx` puts it in a `<style type="text/tailwindcss">` and starts the compiler.
A project with its own theme changes the variables in `theme.css`, then builds the runtime again.

## Which component for which need

| Need | Use |
|---|---|
| Layout | `div` with Tailwind classes: `flex`, `grid`, `gap-4`, `p-6` |
| A list | `Table` in a `div className="rounded-md border"`. Previous and Next buttons under it |
| A row menu | A `DropdownMenu` in the last cell of each row |
| A create or edit form | `Dialog` with `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogFooter` |
| A form in a side panel | `Sheet` with `SheetContent side="right"` |
| A confirm | `Dialog` with two buttons |
| A state | `Badge` with a `variant` |
| A message after an action | `toast('Saved')` or `toast.success('Saved')` |
| A text input | `Label`, then `Input`. A long text is `Textarea` |
| A select | `Select` with `SelectTrigger`, `SelectValue`, `SelectContent` and `SelectItem` |
| A filter above a list | `Input` with a search icon, and `Select` with an "all" item |
| A page header | `Breadcrumb`, then a row with an `h1` and the main `Button` |
| Tabs | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, with the value in state |
| An empty list | One `TableRow` with a `TableCell colSpan` and two lines of text |
| A notice | `Alert` with an icon, `AlertTitle` and `AlertDescription`. `variant="destructive"` for an error |

The variants of a `Badge` are `default`, `secondary`, `destructive` and `outline`.
The variants of a `Button` are `default`, `secondary`, `outline`, `ghost`, `destructive` and `link`.

## Forms that work

| Need | Form |
|---|---|
| Main button | `<Button size="sm" onClick={...}><Plus />Create</Button>` |
| Other buttons | `variant="outline"`, `"secondary"`, `"ghost"`, `"destructive"` or `"link"` |
| Icon button | `<Button variant="ghost" size="icon-sm" aria-label="Actions"><MoreHorizontal /></Button>` |
| Required field | `<Label htmlFor="f-name">Name <span className="text-destructive">*</span></Label>`, then `<Input id="f-name" aria-invalid={bad} />` and `<p className="min-h-5 text-sm text-destructive">{bad ? 'Enter a name' : ''}</p>` |
| Select | `<Select value={v} onValueChange={set}><SelectTrigger className="w-full"><SelectValue placeholder="Select a state" /></SelectTrigger><SelectContent>{...<SelectItem value>}</SelectContent></Select>` |
| Date | `<Input id="f-from" type="date" value={iso} onChange={(e) => set(e.target.value)} />`. The value is a `YYYY-MM-DD` text, so two dates compare as text |
| Number | `<Input type="number" min={0} max={365} value={n} onChange={(e) => set(e.target.value)} />`. Check the range in the save |
| Search field | `<div className="relative w-64"><Search className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" /><Input className="pl-8" /></div>` |
| Row menu | `<DropdownMenu><DropdownMenuTrigger asChild><Button ...></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onSelect={...}>` |
| Dialog | `<Dialog open={!!form} onOpenChange={(open) => { if (!open) setForm(null); }}><DialogContent className="sm:max-w-md" aria-describedby={undefined}>` |
| Side panel | `<Sheet open={open} onOpenChange={setOpen}><SheetContent side="right" aria-describedby={undefined}>`, with `SheetHeader`, `SheetTitle`, `SheetFooter` |
| Text link | `<Button variant="link" className="h-auto p-0" onClick={...}>Title</Button>` |
| Link back in a breadcrumb | `<BreadcrumbLink asChild><button type="button" onClick={...}>List</button></BreadcrumbLink>` |
| Secondary text | `className="text-muted-foreground"`. A light background is `bg-muted` or `bg-muted/40` |
| Detail rows | A `CardContent className="grid gap-3 text-sm"` of rows: `<div className="flex gap-4">`, a label with `w-30 shrink-0 text-muted-foreground`, then the value |
| Checkbox | `<Checkbox id="c" checked={on} onCheckedChange={(v) => setOn(v === true)} />`, then `<Label htmlFor="c">` |
| Message | `toast('Saved')`. With an icon: `toast.success('Saved')` |
| Pages of a list | Slice the rows yourself. Two `<Button variant="outline" size="sm" disabled={...}>` with Previous and Next |
| Number badge in a menu item | `<DropdownMenuItem onSelect={...}><Eye />Detail <Num data-k="3" inline /></DropdownMenuItem>` |

## Traps

- The spec area has its own precompiled Tailwind v3 CSS. Do not change the scope blocks in `theme.css`.
  They keep the Tailwind v4 classes in the prototype and in the dialogs and menus on the body.
  The page tools (`[data-chrome]`) and the page toast are outside the scope.
- `theme.css` has no Tailwind v4 preflight, and its utilities are unlayered.
  The usual shadcn setup (`@import "tailwindcss";`) puts the utilities in a layer.
  Then the v3 preflight of the shell wins, and the main `Button` has no background.
- The v3 classes of the shell apply in the prototype too.
  The v3 `-translate-x-1/2` moved an element two times. `theme.css` has a rule against this.
  If an element moves or sizes in a strange way, look for the class in `assets/tailwind.css`.
- `tw-animate-css` is not in the runtime. `animate-in`, `fade-in-0` and `slide-in-from-right` do nothing.
  Dialogs, sheets and menus open with no motion.
- The compiler starts after the page is parsed. For a moment the page has no styles.
  Buttons with `transition-all` then fade into their colours. Wait one second before you read a style.
- Only the light theme is in. `dark:` classes do nothing.
- lucide 1.x has new names for some icons. `MoreHorizontal`, `Filter` and `CircleHelp` are old names that still work.
  Use the names in `icons`.
- A `Dialog`, a `Sheet`, a `DropdownMenu` and a `Select` list render on the body. They cover the spec area too. This is expected.
- Write colours as theme classes (`text-muted-foreground`, `bg-muted`, `text-destructive`), not as hex values.

## Take the code to a feature

1. Add the components to the project with the shadcn CLI: `npx shadcn@latest add button table dialog`.
2. Copy the menu functions and their mock data.
3. Type `protoImports()` in the browser console of the page. It gives the imports from `@/components/ui/...` and `lucide-react`.
   Check the result. A word in JSX text, like `Save`, can show as an icon import.
4. Add the imports that `protoImports()` does not give: `import { toast } from 'sonner';` and `import { cn } from '@/lib/utils';`.
5. Remove `Numbered` and `Num`. Keep their children. Replace `useMenu` with the routes of the product.
6. The registry now imports `cn` from the `cn` package. This adapter uses `clsx` and `tailwind-merge`. The result is the same.

## Read more

- The documentation: https://ui.shadcn.com/ . Each component page shows its parts and an example.
- The icons: https://lucide.dev/icons/ . The sources of the components: `adapters/shadcn/components/`.
