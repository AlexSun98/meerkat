'use strict';
/*
 * edge.js: runs a page in headless Microsoft Edge and gives back the DOM after the scripts ran. Node built-ins only.
 * Used by check-design.mjs, and by tests/grade-page.mjs.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p)) || '';

function fileUrl(p) { return 'file:///' + path.resolve(p).split(path.sep).join('/'); }

/**
 * Opens url in headless Edge. opts: { width, height, dumpDom, screenshot (a PNG path), budget (virtual ms) }.
 * Returns { dom }. Edge leaves the process that starts it at once and goes on in child processes, and Node cannot
 * wait for those. PowerShell's Start-Process -Wait waits for the whole tree, so Edge starts through it.
 */
function runEdge(url, opts) {
  if (!EDGE) throw new Error('No Edge found. The render needs Microsoft Edge.');
  const o = Object.assign({ width: 1440, height: 1024, dumpDom: true, screenshot: '', budget: 9000 }, opts || {});
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'meerkat-edge-'));
  const outFile = path.join(prof, '..', path.basename(prof) + '-out.txt');
  const list = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--user-data-dir=' + prof, '--window-size=' + o.width + ',' + o.height,
    '--virtual-time-budget=' + o.budget, ...(o.dumpDom ? ['--dump-dom'] : []), ...(o.screenshot ? ['--screenshot=' + path.resolve(o.screenshot)] : []), url]
    .map((a) => "'\"" + a.replace(/'/g, "''") + "\"'").join(',');
  const ps = "Start-Process -FilePath '" + EDGE + "' -ArgumentList " + list + " -RedirectStandardOutput '" + outFile + "' -Wait -WindowStyle Hidden";
  // A busy machine makes a run slow. The wait has room for that, and when it ends for any reason, this run's own Edge
  // processes end too (they are the ones with its profile folder). Without this, a run that waits too long leaves Edge
  // running, the next runs get slower, and the orphans pile up.
  spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', ps], { encoding: 'utf8', timeout: o.timeout || 180000 });
  const mine = path.basename(prof).replace(/'/g, "''");
  spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
    "Get-CimInstance Win32_Process -Filter \"Name='msedge.exe'\" | Where-Object { $_.CommandLine -like '*" + mine + "*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"],
  { encoding: 'utf8', timeout: 30000 });
  let dom = '';
  try { dom = fs.readFileSync(outFile, 'utf8'); fs.rmSync(outFile, { force: true }); } catch (e) { /* no output */ }
  try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { /* Edge can hold a file for a moment. The folder is in the temp folder. */ }
  return { dom };
}

module.exports = { EDGE, fileUrl, runEdge };
