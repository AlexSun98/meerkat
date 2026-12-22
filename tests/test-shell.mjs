// Tests the page shell in headless Edge, on the fixture folder assembled with the mui adapter. No dev server.
// A test script goes into a copy of the page. It acts through window.Meerkat and DOM events (no pixel clicks), and writes
// its findings as JSON into the page. Edge dumps the DOM, and this script reads the JSON and checks it.
// Checks: accept lowers the open count by 1; the review text has an accept line with the right id; merge-review.js applies
// that review text to src/spec.html with exit 0; a badge click opens the right card; the State select changes the prototype
// for empty and error; edit in place saves a two-line value, and the review line carries "\n"; the shell and Node give the
// same open points and review lines for the same spec.
// Usage: node tests/test-shell.mjs [skill folder] [work folder]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { setup, fixtureCopy, run, expect, finish, read, modules } from "./test-lib.mjs";

const { skill, work } = setup("shell");
const { C, S } = modules(skill);
const E = createRequire(path.join(skill, "scripts", "lib", "x.js"))("./edge.js");
if (!E.EDGE) { console.error("No Edge found. This test needs Microsoft Edge."); process.exit(1); }

const dir = fixtureCopy(work, "folder", false);
const asm = run(skill, "assemble.js", [dir, "--adapter", "mui", "--fresh"]);
expect("assemble the fixture with the mui template: exit 0", asm.status === 0, "exit " + asm.status);
const page = path.join(dir, "index.html");
const html = read(page);
const fileSpec = S.extractParts(html).spec;
const nodeOpen = C.openPoints(S.loadSpec(fileSpec).model).length;

// The test inside the page. It runs after the prototype rendered.
const TEST = `<script>
(async function () {
  var out = { errs: window.__errs }, D = document;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var appText = function () { return (D.getElementById('app').innerText || '').trim(); };
  for (var i = 0; i < 60 && !appText(); i++) await wait(150);
  try {
    // The bar right after load: React registers the reveal steps after its first paint, and the bar must show them
    await wait(300);
    out.bar0 = Array.prototype.map.call(D.querySelectorAll('#fnBar .mk-fchip'), function (c) { return c.getAttribute('data-k') + ':' + c.getAttribute('data-where'); });
    out.core = typeof window.MeerkatCore === 'object' && typeof MeerkatCore.read === 'function' && typeof MeerkatCore.domTree === 'function';
    Meerkat.setAuthor('Tess Tester');
    var pts = Meerkat.openPoints();
    out.open0 = pts.length;
    // Accept: the Accept button of the first suggestion of the screen in the Decide tab
    var p = pts.filter(function (x) { return x.state === 'sug' && x.screen === 'orders'; })[0];
    out.acceptId = p.id;
    Meerkat.setTab('decide');
    var item = D.querySelector('.mk-dz-item[data-pid="' + CSS.escape(p.id) + '"]');
    item.querySelector('[data-act="accept"]').click();
    await wait(300);
    out.open1 = Meerkat.openPoints().length;
    out.review1 = Meerkat.reviewText();
    // A badge click
    D.querySelector('#app .mk-badge[data-k="2"]').click();
    await wait(300);
    var card = D.querySelector('#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"]');
    out.badge = { tab: D.getElementById('specAside').getAttribute('data-tab'), open: card.hasAttribute('data-ui-open'),
      shown: card.closest('article').hasAttribute('data-ui-show'), others: D.querySelectorAll('#specBody section[data-layer="function"][data-ui-open]').length };
    // A criterion shows as Given, When, Then. An edit gets the plain sentence back, and the saved spec never has the rows
    var ac = D.querySelector('#specBody li[data-ac="orders-2.1"]'), st = MeerkatShell.store, t = st.textOf(ac);
    out.gwt = { rows: ac.querySelectorAll('.mk-gwt-r').length };
    MeerkatShell.act.startEdit(ac);
    out.gwt.edit = ac.textContent === t && !ac.querySelector('.mk-gwt') && getComputedStyle(ac).fontSize !== '0px';
    MeerkatShell.act.cancelEdit();
    out.gwt.back = ac.querySelectorAll('.mk-gwt-r').length === 3 && st.textOf(ac) === t;
    out.gwt.saved = !/mk-gwt|data-ui-gwt/.test(Meerkat.specHtml());
    // Needs you: Next goes to each open item, and each one is on the screen, also when its section was folded
    Meerkat.setTab('spec');
    var bar = D.getElementById('needBar'), V = MeerkatShell.view, seen = [], total = V.needs().length;
    V.closeAllSections(); V.refresh();
    out.need = { total: total, text: bar.textContent, hidden: bar.hidden, tab: D.getElementById('cntDecide').textContent };
    for (var ni = 0; ni < total; ni++) {
      bar.querySelector('[data-need="1"]').click(); await wait(60);
      var id = V.needs()[V.needPlace()].id, box = V.byId(id).getBoundingClientRect(), pane = V.specBody().getBoundingClientRect();
      if (box.height > 0 && box.bottom > pane.top && box.top < pane.bottom) seen.push(id);
    }
    out.need.seen = seen.filter(function (x, i) { return seen.indexOf(x) === i; }).length;
    out.need.last = bar.querySelector('b').textContent;
    out.need.focus = D.activeElement === bar.querySelector('[data-need="1"]');
    // The screen switch: hidden for one screen. With many, it marks the start and the place, and folds to a list when there is no room
    var sn = D.getElementById('screenNav'), realScreens = V.screens, first = V.screens()[0];
    out.screens = { count: realScreens().length, hidden: sn.hidden };
    var fake = function (n) { return function () { var l = [first]; for (var q = 1; q < n; q++) l.push({ id: 'x' + q, label: 'Screen with a name ' + q, functions: [] }); return l; }; };
    V.screens = fake(2); V.renderScreens();
    out.screens.two = { hidden: sn.hidden, here: sn.querySelectorAll('[aria-current="page"]').length, home: sn.querySelectorAll('.mk-sn .mk-sn-home').length, fold: sn.hasAttribute('data-fold'), need: !!sn.querySelector('.mk-sn .mk-count') };
    V.screens = fake(30); V.renderScreens();
    out.screens.many = { fold: sn.hasAttribute('data-fold'), options: sn.querySelectorAll('option').length, value: sn.querySelector('select').value === first.id, bar: D.getElementById('topBar').scrollWidth <= D.getElementById('topBar').clientWidth };
    V.screens = realScreens; V.renderScreens();
    // Product is one click away, in its own tab. A menu click in the prototype does not leave it
    var shows = function () { return Array.from(D.querySelectorAll('#specBody article[data-layer]')).filter(function (a) { return a.getBoundingClientRect().height > 0; }).map(function (a) { return a.getAttribute('data-screen') || 'product'; }).join(); };
    D.getElementById('tabProduct').click();
    out.product = { shown: shows(), sel: D.getElementById('tabProduct').getAttribute('aria-selected'), by: V.specBody().getAttribute('aria-labelledby') };
    window.showMenuPane(V.activeId()); out.product.stays = shows();
    D.getElementById('tabSpec').click(); out.product.spec = shows();
    V.closeAllSections(); V.refresh();
    // The State select
    var sel = D.getElementById('stateSelect'), t0 = appText();
    sel.value = 'empty'; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
    var t1 = appText();
    sel.value = 'error'; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(600);
    var t2 = appText();
    out.states = { body: D.body.getAttribute('data-scenario'), empty: t1 !== t0, error: t2 !== t0 && t2 !== t1, emptyText: t1.slice(0, 300), errorText: t2.slice(0, 300) };
    sel.value = 'default'; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(300);
    // How it works: the list gives the numbers, so a number that the writer typed is not a step and not a part of one
    out.steps = { lost: V.steps('1. Open the order of table 2. 2. Click Edit. A dialog opens. 3. Click Save.'), typed: V.steps('1. Open the order.\\n2) Click Edit.'),
      lines: V.steps('Click Edit. A dialog opens.\\nClick Save.'), plain: V.steps('The screen opens on the list. Reset clears the filters.'), count: V.steps('3 rows show.\\nClick a row.') };
    // Edit in place: a double click, two lines of text, Ctrl+Enter
    Meerkat.setTab('spec');
    var el = D.querySelector('#specBody [data-id="orders.f2.interaction"]');
    el.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    out.editable = el.isContentEditable;
    el.textContent = 'Click Create order. A dialog opens.\\nCreate saves the order. Cancel closes the dialog.';
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }));
    await wait(300);
    out.edit = { html: el.innerHTML, by: el.getAttribute('data-by'), text: MeerkatCore.domTree(D.getElementById('specBody')).text(el), editable: el.isContentEditable,
      saved: (localStorage.getItem(PROTO_KEY) || '').indexOf('A dialog opens.<br>Create saves') >= 0 };
    out.review = Meerkat.reviewText();
    out.lines = Meerkat.reviewLines();
    out.open2 = Meerkat.openPoints().length;
    out.specHtml = Meerkat.specHtml();
    out.log = JSON.parse(localStorage.getItem(PROTO_KEY + ':log') || '[]');
    // Needs you and AI assumptions: the Decide count is only what needs a person; Accept all clears the assumptions
    var mine = function (t) { return Meerkat.openPoints().filter(function (x) { return x.tier === t && (x.screen === 'orders' || x.layer === 'product'); }).length; };
    Meerkat.setTab('decide'); await wait(150);
    out.tier = { badge: +D.getElementById('cntDecide').textContent, asks: mine('ask'), before: mine('assume'), linesBefore: Meerkat.reviewLines().filter(function (l) { return l.indexOf('accept') === 0; }).length };
    // The list numbers its items. A jump marks one place, long enough to find it, in a colour that nothing else has
    var asm = function () { return Array.from(D.querySelectorAll('#decidePane .mk-dz-item-a')); };
    out.asm = { n: asm().map(function (x) { return x.querySelector('.mk-dz-n').textContent; }) };
    var jump = async function (i) { Meerkat.setTab('decide'); await wait(100); var it = asm()[i]; it.querySelector('[data-act="show"]').click(); await wait(200); return it.getAttribute('data-pid'); };
    var marked = function () { return Array.from(D.querySelectorAll('[data-ui-found]')).map(function (x) { return x.getAttribute('data-id'); }).join(); };
    var first5 = await jump(4); out.asm.first = marked() === first5;
    var last = asm().length - 1, want = await jump(last), pl = D.querySelector('[data-ui-found]'), cs = getComputedStyle(pl), pb = pl.getBoundingClientRect(), sb = V.specBody().getBoundingClientRect();
    out.asm.moved = marked() === want; out.asm.width = cs.outlineWidth; out.asm.color = cs.outlineColor; out.asm.back = cs.backgroundColor; out.asm.seen = pb.height > 0 && pb.bottom > sb.top && pb.top < sb.bottom;
    V.refresh(); await wait(4300); out.asm.after4 = marked() === want; await wait(2000); out.asm.after6 = marked();
    out.asm.saved = Meerkat.specHtml().indexOf('data-ui-found') < 0;
    Meerkat.setTab('decide'); await wait(150);
    // Accept in the open list: the list stays open, and the next item is at the place of the accepted one. The same after a jump to the spec and back
    var dp = D.getElementById('decidePane'), fold = function () { return D.querySelector('#decidePane .mk-dz-assume'); };
    fold().open = true; await wait(100);
    var at = Math.min(5, asm().length - 2), next = asm()[at + 1].getAttribute('data-pid'), len = asm().length, y0 = asm()[at].getBoundingClientRect().top;
    asm()[at].scrollIntoView({ block: 'center' }); y0 = asm()[at].getBoundingClientRect().top;
    var btn = asm()[at].querySelector('[data-act="accept"]'); btn.focus(); btn.click(); await wait(300);
    out.fold = { open: fold().open, one: asm().length === len - 1, next: asm()[at].getAttribute('data-pid') === next, focus: D.activeElement === asm()[at], moved: Math.round(asm()[at].getBoundingClientRect().top - y0), top: dp.scrollTop };
    asm()[at].querySelector('[data-act="show"]').click(); await wait(200); Meerkat.setTab('decide'); await wait(200);
    out.fold.back = fold().open && Math.abs(dp.scrollTop - out.fold.top) < 3; out.fold.topBack = dp.scrollTop;
    fold().open = false; V.renderDecide(); out.fold.closed = !fold().open;
    // The proof of an answer shows in Needs you only: the example as a table with the suggested column marked, then the facts
    var pf = D.querySelector('.mk-dz-item[data-pid="orders.f2.q1"] .mk-pf'), li0 = D.querySelector('.mk-dz-item[data-pid="product.q1"] .mk-pf');
    out.pf = pf && li0 && { pick: Array.prototype.map.call(pf.querySelectorAll('[data-pick]'), function (c) { return c.textContent; }).join(), color: getComputedStyle(pf.querySelector('td[data-pick]')).backgroundColor, so: pf.querySelector('.mk-pf-so').textContent,
      link: pf.querySelector('a').href, own: pf.querySelector('a').target, none: pf.querySelectorAll('[data-none]').length, place: li0.querySelector('code').textContent, links: li0.querySelectorAll('a').length,
      wide: pf.scrollWidth <= pf.clientWidth + 1, asm: D.querySelectorAll('.mk-dz-assume .mk-pf').length, saved: Meerkat.reviewText().indexOf('second call is lost') < 0 };
    // A question that the AI answered is in the Decided list, with its reason. It was in no list before, so nobody could find it
    var qe = V.byId('orders.f2.q1'), qs = qe.getAttribute('data-suggest'), byAi = function () { var b = D.querySelector('#decidePane [data-act="dshow"][data-id="orders.f2.q1"]'); return b && b.parentNode.textContent; };
    var setT = function (e, t) { e.textContent = t; };
    out.ai = { before: byAi() };
    qe.removeAttribute('data-suggest'); setT(qe, 'Yes, two drafts'); MeerkatShell.store.changed(); V.refresh();
    out.ai.after = byAi(); D.querySelector('#decidePane [data-act="dshow"][data-id="orders.f2.q1"]').click(); await wait(200); out.ai.goes = marked();
    qe = V.byId('orders.f2.q1'); setT(qe, ''); qe.setAttribute('data-suggest', qs); MeerkatShell.store.changed(); Meerkat.setTab('decide'); V.closeAllSections(); V.refresh(); await wait(100); out.ai.end = byAi();
    // After a person decided, the proof stays behind the same green button as for an answer of the AI. Before, it was gone after Accept
    var foldOf = function (t) { qe = V.byId('orders.f2.q1'); qe.removeAttribute('data-suggest'); qe.setAttribute('data-user-edited', '1'); qe.setAttribute('data-ai-answer', qs); setT(qe, t); MeerkatShell.store.changed(); V.refresh();
      var f = D.querySelector('#decidePane [data-act="dshow"][data-id="orders.f2.q1"]').parentNode.querySelector('.mk-pf-fold'); return f && { open: f.open, label: f.querySelector('summary').textContent, color: getComputedStyle(f.querySelector('summary')).backgroundColor, other: !!f.querySelector('.mk-pf-other'), proof: f.querySelector('.mk-pf').textContent }; };
    out.kept = { same: foldOf(qs), other: foldOf('No, one draft') };
    qe.removeAttribute('data-user-edited'); qe.removeAttribute('data-ai-answer'); setT(qe, 'Yes, two drafts'); MeerkatShell.store.changed(); V.refresh();
    var af = D.querySelector('#decidePane [data-act="dshow"][data-id="orders.f2.q1"]').parentNode.querySelector('.mk-pf-fold');
    out.kept.ai = af && [af.open, af.querySelector('summary').textContent, getComputedStyle(af.querySelector('summary')).backgroundColor].join();
    qe = V.byId('orders.f2.q1'); setT(qe, ''); qe.setAttribute('data-suggest', qs); MeerkatShell.store.changed(); V.refresh(); await wait(100);
    var allBtn = D.querySelector('#decidePane [data-act="accept-all"]');
    out.tier.hasAll = !!allBtn;
    if (allBtn) { allBtn.click(); await wait(400); }
    out.tier.after = mine('assume'); out.tier.asksAfter = mine('ask');
    out.tier.linesAfter = Meerkat.reviewLines().filter(function (l) { return l.indexOf('accept') === 0; }).length;
    // Sections of a card: "Only this" shows one section, "Show all sections" brings the others back
    Meerkat.setTab('spec'); await wait(100);
    var c2 = D.querySelector('#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"]');
    // A closed card shows its section labels too. A click on one opens the card with that section, also when the section was open before
    if (c2.hasAttribute('data-ui-open')) { c2.querySelector(':scope > [data-part="name"]').click(); await wait(200); }
    var lab2 = function () { return D.querySelector('#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"] > .mk-k[data-k-part="criteria"]'); };
    var seen = function () { var l = lab2(), e = l.nextElementSibling; return [l.parentNode.hasAttribute('data-ui-open'), l.getAttribute('aria-expanded'), getComputedStyle(e).display !== 'none'].join(); };
    out.closed = [seen()]; lab2().click(); await wait(300); out.closed.push(seen());
    D.querySelector('#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"] > [data-part="name"]').click(); await wait(200);
    out.closed.push(seen()); lab2().click(); await wait(300); out.closed.push(seen());
    lab2().click(); await wait(200);
    var shown = function () { var f = D.querySelector('#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"]'); return Array.prototype.filter.call(f.querySelectorAll(':scope > [data-part]:not([data-part="name"])'), function (e) { return getComputedStyle(e).display !== 'none'; }).map(function (e) { return e.getAttribute('data-part'); }); };
    var card2 = '#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"]';
    out.secBefore = shown();
    D.querySelector(card2 + ' > .mk-k[data-k-part="criteria"]').click(); await wait(200);
    out.secOne = shown();
    D.querySelector(card2 + ' > .mk-k[data-k-part="criteria"]').click(); await wait(200);
    out.secAgain = shown();
    D.querySelector(card2 + ' [data-sec-all]').click(); await wait(200);
    out.secAll = shown();
    D.querySelector(card2 + ' [data-sec-none]').click(); await wait(200);
    out.secNone = shown();
    // The Test tab: the numbers of the plan must be the numbers of the core (a check counted twice once showed 8 E2E for 4)
    Meerkat.setTab('test'); await wait(200);
    out.plan = Array.prototype.map.call(D.querySelectorAll('.mk-tt-plan tbody tr'), function (tr) { return Array.prototype.map.call(tr.cells, function (c) { return c.textContent; }); });
    out.testRules = D.querySelectorAll('#testPane .mk-tp-rules li').length;
    // The flows: the Play button beside each criterion that has a flow, and each flow plays to the end
    Meerkat.setTab('spec'); await wait(100);
    out.playBtns = D.querySelectorAll('#specBody li[data-ac] [data-play]').length;
    out.flowRes = await MeerkatShell.flow.runAll();
    // A design system dialog hides the page from screen readers while it closes. Wait until it is gone
    await wait(900);
    // The function bar and reveal. Function 3 (the order drawer) has no number until a useReveal step opens the drawer
    out.bar = Array.prototype.map.call(D.querySelectorAll('#fnBar .mk-fchip'), function (c) { return c.getAttribute('data-k') + ':' + c.getAttribute('data-where'); });
    out.where3 = Meerkat.whereIs('3');
    out.reveal3 = await Meerkat.reveal('3');
    out.card3 = D.querySelector('#specBody article[data-screen="orders"] section[data-layer="function"][data-k="3"]').hasAttribute('data-ui-open');
    out.badge3 = !!Array.prototype.filter.call(D.querySelectorAll('.mk-badge[data-k="3"]'), function (b) { return b.getBoundingClientRect().width > 0; }).length;
    out.reach = await MeerkatShell.view.reachAll('orders');
    await wait(200);
    out.where3after = Meerkat.whereIs('3');
  } catch (e) { out.ex = String(e && e.stack || e); }
  var s = D.createElement('script'); s.type = 'application/json'; s.id = 'shellTest';
  s.textContent = JSON.stringify(out).replace(/</g, '\\\\u003c');
  D.body.appendChild(s);
})();
</script>`;
const ERRS = "<script>window.__errs=[];addEventListener('error',function(e){window.__errs.push(String(e.message)+' line '+e.lineno)});</script>";
const testPage = path.join(dir, "shell-test.html");
fs.writeFileSync(testPage, html.replace("<head>", "<head>" + ERRS).replace(/<\/body>(?![\s\S]*<\/body>)/, TEST + "\n</body>"), "utf8");
const { dom } = E.runEdge(E.fileUrl(testPage), { width: 1440, height: 1000, budget: 30000 });
const m = dom.match(/<script type="application\/json" id="shellTest">([\s\S]*?)<\/script>/);
let r = null;
try { r = m ? JSON.parse(m[1]) : null; } catch (e) { r = null; }
expect("the test ran in the page", !!r && !r.ex, r ? (r.ex || "ok").slice(0, 300) : "no JSON in the DOM (length " + dom.length + ")");
expect("a criterion shows as 3 rows, an edit gives the plain sentence, and the saved spec has no rows", r.gwt.rows === 3 && r.gwt.edit && r.gwt.back && r.gwt.saved, JSON.stringify(r.gwt));
if (!r || r.ex) finish();

expect("no script error in the page", !r.errs.length, r.errs.join(" | ").slice(0, 300));
expect("the page exposes window.MeerkatCore", r.core);
expect("shell open points = Node core open points for the file spec", r.open0 === nodeOpen, r.open0 + " in the page, " + nodeOpen + " in Node");
expect("accept a suggestion lowers the open count by 1", r.open1 === r.open0 - 1, r.open0 + " -> " + r.open1);
expect("the review text has the accept line with the right id", r.review1.split("\n").includes("accept  " + r.acceptId), r.acceptId);
expect("screens: the switch shows the place, the start and what needs you, and folds to a list with many screens", r.screens.hidden === (r.screens.count < 2) && !r.screens.two.hidden && r.screens.two.here === 1 && r.screens.two.home === 1 && !r.screens.two.fold && r.screens.two.need && r.screens.many.fold && r.screens.many.options === 30 && r.screens.many.value && r.screens.many.bar, JSON.stringify(r.screens));
expect("product: its own tab shows the product, and Spec shows the screen", r.product.shown === "product" && r.product.sel === "true" && r.product.by === "tabProduct" && r.product.stays === "product" && r.product.spec === "orders", JSON.stringify(r.product));
expect("needs you: Next shows every open item once, also in folded sections, and keeps the keyboard", r.need.total > 3 && r.need.seen === r.need.total && r.need.tab === String(r.need.total) && !r.need.hidden && r.need.last === r.need.total + " of " + r.need.total + " that need you" && r.need.focus, JSON.stringify(r.need));
expect("a badge click shows the Spec tab and opens card 2 of the active screen", r.badge.tab === "spec" && r.badge.open && r.badge.shown, JSON.stringify(r.badge));
expect("the state switch to empty changes the prototype", r.states.empty && /no orders yet/i.test(r.states.emptyText), r.states.emptyText.replace(/\s+/g, " ").slice(0, 80));
expect("the state switch to error changes the prototype", r.states.error && /did not load/i.test(r.states.errorText), r.states.errorText.replace(/\s+/g, " ").slice(0, 80));
{
  const same = (got, want) => JSON.stringify(got) === JSON.stringify(want);
  expect("how it works: typed numbers with no line breaks give one step for each number, and a step keeps its sentences", same(r.steps.lost, ["Open the order of table 2.", "Click Edit. A dialog opens.", "Click Save."]), JSON.stringify(r.steps.lost));
  expect("how it works: a typed number at the start of a line is not shown, so no step has two numbers", same(r.steps.typed, ["Open the order.", "Click Edit."]), JSON.stringify(r.steps.typed));
  expect("how it works: one step for each line, or for each sentence when the text is one line", same(r.steps.lines, ["Click Edit. A dialog opens.", "Click Save."]) && same(r.steps.plain, ["The screen opens on the list.", "Reset clears the filters."]), JSON.stringify([r.steps.lines, r.steps.plain]));
  expect("how it works: a step that starts with a count keeps the count", same(r.steps.count, ["3 rows show.", "Click a row."]), JSON.stringify(r.steps.count));
}
expect("edit in place: the field is editable after a double click", r.editable);
expect("edit in place saves a two-line value as two lines (a br)", /A dialog opens\.<br>Create saves/.test(r.edit.html) && r.edit.text === "Click Create order. A dialog opens.\nCreate saves the order. Cancel closes the dialog.", r.edit.html.slice(0, 120));
expect("edit in place marks the author and saves the copy in this browser", r.edit.by === "Tess Tester" && r.edit.saved && !r.edit.editable);
const setLine = "set     orders.f2.interaction :: Click Create order. A dialog opens.\\nCreate saves the order. Cancel closes the dialog.";
expect("right after load, the bar already knows the reveal step of function 3", r.bar0.join(" ") === "1:here 2:here 3:step", r.bar0.join(" "));
expect("the Decide count shows only the points that need a person", r.tier.badge === r.tier.asks && r.tier.before > 0, JSON.stringify(r.tier));
expect("AI assumptions: the items count 1, 2, 3 with no number twice", r.asm.n.length === r.tier.before && r.asm.n.every((x, i) => x === (i + 1) + "."), r.asm.n.join(" "));
expect("a jump marks one place on the screen with a strong pink box, and the next jump moves it", r.asm.first && r.asm.moved && r.asm.seen && r.asm.width === "4px" && r.asm.color === "rgb(230, 0, 122)" && r.asm.back === "rgb(255, 224, 240)", JSON.stringify(r.asm));
expect("the mark of a jump stays more than 4 seconds, also after a refresh, then goes and is never saved", r.asm.after4 && r.asm.after6 === "" && r.asm.saved, JSON.stringify([r.asm.after4, r.asm.after6, r.asm.saved]));
expect("Accept keeps the AI assumptions open, and the next item takes the place of the accepted one", r.fold.open && r.fold.one && r.fold.next && r.fold.focus && Math.abs(r.fold.moved) < 40, JSON.stringify(r.fold));
expect("after a jump to the spec, the Decide tab is open at the same place, and a closed list stays closed", r.fold.back && r.fold.top > 0 && r.fold.closed, JSON.stringify(r.fold));
expect("Needs you shows the proof: a table with the suggested column in green, the point, and a source to open", r.pf && r.pf.pick === "Two drafts,Draft A,Draft B" && r.pf.color === "rgb(181, 242, 106)" && /second call is lost/.test(r.pf.so) && r.pf.link === "https://example.com/requirement#line-3" && r.pf.own === "_blank" && r.pf.none === 1 && r.pf.wide && r.pf.saved, JSON.stringify(r.pf));
expect("a source that is no web address is text, and an AI assumption shows no proof", r.pf && r.pf.links === 0 && r.pf.place === "requirement, whole text" && r.pf.asm === 0, JSON.stringify(r.pf));
expect("an accepted answer keeps its proof in the Decided list, behind a green button", r.kept.same && !r.kept.same.open && r.kept.same.label === "Show the proof" && r.kept.same.color === "rgb(181, 242, 106)" && !r.kept.same.other && /second call is lost/.test(r.kept.same.proof), JSON.stringify(r.kept));
expect("an answer of the AI has the same button as an answer of a person", r.kept.ai === "false,Show the proof,rgb(181, 242, 106)", JSON.stringify(r.kept.ai));
expect("a different answer of a person says that the proof belongs to the AI suggestion", r.kept.other && r.kept.other.label === "Show the proof" && r.kept.other.other && /Your answer is different/.test(r.kept.other.proof), JSON.stringify(r.kept));
expect("a question that the AI answered shows its proof in the Decided list", /second call is lost/.test(r.ai.after), r.ai.after);
expect("a question that the AI answered is in the Decided list with its reason, and a click goes to it", !r.ai.before && /Yes, two drafts/.test(r.ai.after) && /Why: The requirement does not limit it/.test(r.ai.after) && /Decided by the AI/.test(r.ai.after) && r.ai.goes === "orders.f2.q1" && !r.ai.end, JSON.stringify(r.ai));
expect("Accept all clears every AI assumption of the screen and the product, and leaves Needs you alone", r.tier.hasAll && r.tier.after === 0 && r.tier.asksAfter === r.tier.asks, JSON.stringify(r.tier));
expect("Accept all writes one accept line for each assumption in the review text", r.tier.linesAfter - r.tier.linesBefore === r.tier.before, (r.tier.linesAfter - r.tier.linesBefore) + " lines for " + r.tier.before);
{
  const crit = C.criteria(S.loadSpec(fileSpec).model), row = r.plan.find((x) => x[0] === "Orders");
  const want = ["story", "e2e", "manual"].map((l) => String(crit.filter((c) => c.screen === "orders" && c.level === l).length));
  expect("the Test tab plan shows the same Storybook, E2E and Person counts as the core", !!row && row.slice(1, 4).join("|") === want.join("|"), (row ? row.slice(1, 4).join("|") : "no Orders row") + " vs " + want.join("|"));
  const sec = JSON.stringify({ before: r.secBefore, one: r.secOne, again: r.secAgain, all: r.secAll, none: r.secNone });
  expect("a closed card: a click on a section label opens the card and that section, twice", JSON.stringify(r.closed) === JSON.stringify(["false,false,false", "true,true,true", "false,false,false", "true,true,true"]), JSON.stringify(r.closed));
  expect("sections of a card start closed", r.secBefore.length === 0, sec);
  expect("a click on a closed section opens it, a second click closes it", r.secOne.join() === "criteria" && r.secAgain.length === 0, sec);
  expect("Open all sections opens every section, Close all sections closes them", r.secAll.length > 3 && r.secAll.indexOf("criteria") >= 0 && r.secNone.length === 0, sec);
expect("the Test tab lists the plan rules", r.testRules >= 3, r.testRules + " rules");
}
expect("each criterion with a flow gets a Play button in the spec", r.playBtns === 3, r.playBtns + " buttons");
expect("the fixture flows play to the end: create an order, and the empty customer message", r.flowRes["orders-2.1"] && r.flowRes["orders-2.1"].ok && r.flowRes["orders-2.2"] && r.flowRes["orders-2.2"].ok, JSON.stringify(r.flowRes));
expect("the function bar lists every function of the screen", r.bar.length === 3 && r.bar[0] === "1:here", r.bar.join(" "));
expect("a function with no number on the first view and a useReveal step is 'step'", r.where3 === "step", r.where3);
expect("reveal runs the step: the drawer opens, its number shows, the card opens", r.reveal3.ok && r.reveal3.how === "step" && r.badge3 && r.card3, JSON.stringify(r.reveal3));
expect("reachAll reaches every function, and goes home after (the drawer closes)", r.reach.length === 3 && r.reach.every((f) => f.ok) && r.where3after === "step", JSON.stringify(r.reach) + " " + r.where3after);
expect("the review line of the two-line value carries \\n", r.lines.includes(setLine), r.lines.filter((l) => l.indexOf("orders.f2.interaction") >= 0).join(" | "));

// The same spec in Node: open points and review lines
const live = S.loadSpec(r.specHtml).model;
expect("shell open points = Node open points for the changed spec", C.openPoints(live).length === r.open2, r.open2 + " in the page, " + C.openPoints(live).length + " in Node");
const nodeLines = C.reviewLines(live, S.loadSpec(fileSpec).model, r.log);
expect("shell review lines = Node review lines for the same spec and log", JSON.stringify(nodeLines) === JSON.stringify(r.lines), nodeLines.length + " in Node, " + r.lines.length + " in the page");

// merge-review.js applies the review text of the page
const reviewFile = path.join(work, "review.txt");
fs.writeFileSync(reviewFile, r.review, "utf8");
const mr = run(skill, "merge-review.js", [reviewFile, dir]);
expect("merge-review.js applies the review text: exit 0", mr.status === 0, "exit " + mr.status + " " + (mr.status ? mr.out.slice(0, 300) : ""));
const merged = S.loadSpec(read(path.join(dir, "src", "spec.html")));
const val = (id) => C.values(merged.model).find((x) => x.v.id === id);
const acc = val(r.acceptId), inter = val("orders.f2.interaction");
expect("the merged spec has the accepted value, by the reviewer", acc && acc.v.state === "done" && acc.v.by === "Tess Tester", acc ? acc.v.state + " " + acc.v.by : "no value");
expect("the merged spec has the two-line value with its line break", inter && inter.v.text === "Click Create order. A dialog opens.\nCreate saves the order. Cancel closes the dialog.", inter ? JSON.stringify(inter.v.text) : "no value");
expect("after the merge the spec has 1 open point fewer than the file (the accept)", C.openPoints(merged.model).length === nodeOpen - 1, C.openPoints(merged.model).length + " open");

// The reach check of check-design.mjs must fail when a function has no number and no reveal step:
// a reviewer could not find it in the prototype. Remove the useReveal step of the fixture and run the check.
const bare = fixtureCopy(work, "noreveal", false);
const protoFile = path.join(bare, "src", "proto.tsx");
const proto = read(protoFile);
fs.writeFileSync(protoFile, proto.replace(/^\s*useReveal\(.*\);\s*$/m, ""), "utf8");
expect("the fixture copy has no useReveal step", proto.includes("useReveal(") && !read(protoFile).includes("useReveal("));
run(skill, "assemble.js", [bare, "--adapter", "mui", "--fresh"]);
const cd = run(skill, "check-design.mjs", [path.join(bare, "index.html"), "--menu", "orders"]);
expect("check-design: no reveal step for the drawer function gives a reach FAIL and exit 3", cd.status === 3 && /FAIL\s+\[orders\] every function can be reached: 3 Order detail/.test(cd.out), "exit " + cd.status + " " + (cd.out.match(/.*reached.*/) || [""])[0]);
// check-flows.mjs must fail when a flow expects text that the prototype never shows. A pass must mean something.
const broken = fixtureCopy(work, "brokenflow", false);
const fl = JSON.parse(read(path.join(broken, "src", "flows.json")));
fl["orders-2.2"][2].see = "A message that the prototype never shows";
fs.writeFileSync(path.join(broken, "src", "flows.json"), JSON.stringify(fl), "utf8");
run(skill, "assemble.js", [broken, "--adapter", "mui", "--fresh"]);
const cf = run(skill, "check-flows.mjs", [broken]);
expect("check-flows: a flow that expects missing text fails with exit 3, and the good flow passes", cf.status === 3 && /FAIL\s+orders-2\.2\s+step 3/.test(cf.out) && /PASS\s+orders-2\.1/.test(cf.out), "exit " + cf.status + " " + cf.out.split("\n").filter((l) => /orders-2/.test(l)).join(" | "));
// A Material select opens on the mouse press, and its options are list items. The choose step must pick a value,
// and must fail when the option does not exist (flows once could not pick a select value)
const ch = fixtureCopy(work, "chooseflow", false);
const chf = JSON.parse(read(path.join(ch, "src", "flows.json")));
chf["orders-1.1"] = [{ say: "Pick Draft in Status", choose: "Status", option: "Draft" }, { say: "A Draft order shows", see: "Kestrel Freight" }, { say: "Confirmed orders are gone", gone: "Harbourview Dental Group" }];
chf["orders-3.1"] = [{ say: "Pick a status that does not exist", choose: "Status", option: "Archived" }];
fs.writeFileSync(path.join(ch, "src", "flows.json"), JSON.stringify(chf), "utf8");
run(skill, "assemble.js", [ch, "--adapter", "mui", "--fresh"]);
const cc = run(skill, "check-flows.mjs", [ch]);
expect("choose: a flow picks Draft in a Material select, and the list filters", /PASS\s+orders-1\.1/.test(cc.out), cc.out.split("\n").filter((l) => /orders-1\.1/.test(l)).join(" | "));
expect("choose: an option that does not exist fails the flow", cc.status === 3 && /FAIL\s+orders-3\.1\s+step 1: the select "Status" shows no option "Archived"/.test(cc.out), "exit " + cc.status + " " + cc.out.split("\n").filter((l) => /orders-3\.1/.test(l)).join(" | "));
/* ---------------- A browser that blocks its storage ---------------- */
// A preview pane can block localStorage. The sections of a function card once stayed closed there, because the open list was only in the storage.
const BLOCK = "<script>Object.defineProperty(window, 'localStorage', { get: function () { throw new DOMException('denied', 'SecurityError'); } });</script>";
const BLOCK_TEST = `<script>setTimeout(function () {
  var D = document, out = {}, fn = '#specBody article[data-screen="orders"] section[data-layer="function"][data-k="2"]';
  var count = function () { return D.querySelectorAll(fn + ' > .mk-k[aria-expanded="true"]').length; };
  try {
    Meerkat.setTab('spec'); D.querySelector(fn + ' > [data-part="name"]').click();
    out.start = count();
    D.querySelector(fn + ' > .mk-k').click(); out.one = count();
    D.querySelector(fn + ' [data-sec-all]').click(); out.all = count(); out.labels = D.querySelectorAll(fn + ' > .mk-k').length;
    D.querySelector(fn + ' [data-sec-none]').click(); out.none = count();
    Meerkat.setAuthor('Tess Tester');
    var p = Meerkat.openPoints().filter(function (x) { return x.state === 'sug' && x.screen === 'orders'; })[0];
    Meerkat.setTab('decide'); D.querySelector('.mk-dz-item[data-pid="' + CSS.escape(p.id) + '"] [data-act="accept"]').click();
    out.id = p.id;
  } catch (e) { out.ex = String(e && e.stack || e); }
  setTimeout(function () {
    out.review = Meerkat.reviewText(); out.warns = D.body.innerText.indexOf('Could not save in this browser') >= 0;
    var s = D.createElement('script'); s.type = 'application/json'; s.id = 'blockTest'; s.textContent = JSON.stringify(out).replace(/</g, '\\\\u003c'); D.body.appendChild(s);
  }, 500);
}, 2500);</script>`;
const blockPage = path.join(dir, "block-test.html");
fs.writeFileSync(blockPage, html.replace("<head>", "<head>" + BLOCK).replace(/<\/body>(?![\s\S]*<\/body>)/, () => BLOCK_TEST + "\n</body>"), "utf8");
const bm = E.runEdge(E.fileUrl(blockPage), { width: 1440, height: 1000 }).dom.match(/<script type="application\/json" id="blockTest">([\s\S]*?)<\/script>/);
const b = bm ? JSON.parse(bm[1]) : {};
expect("storage blocked: a section of a card opens, and all open and close", b.start === 0 && b.one === 1 && b.all > 1 && b.all === b.labels && b.none === 0, JSON.stringify([b.start, b.one, b.all, b.labels, b.none, b.ex]));
expect("storage blocked: the review text has the name and the accept line", /by: Tess Tester/.test(b.review) && String(b.review).split("\n").some((l) => l.trim().split(/ +/).join(" ") === "accept " + b.id), String(b.review).split("\n").slice(0, 8).join(" | "));
expect("storage blocked: the page says that it could not save", b.warns === true);

finish();
