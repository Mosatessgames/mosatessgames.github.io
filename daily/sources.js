// Only known campaign labels go to Google Play. No full referrer or query data.
const sources = new Map([
  ['dlegameshub.com', 'dlegameshub'],
  ['dailygamehub.com', 'dailygamehub'],
  ['dles.today', 'dles'],
  ['krilldex.com', 'dles'],
  ['dledir.com', 'dledir'],
  ['qorble.com', 'qorble'],
  ['krillionverse.com', 'krillionverse'],
  ['dailygamesatlas.com', 'dailygamesatlas'],
  ['newgamemap.com', 'newgamemap'],
  ['playlin.io', 'playlin'],
  ['findle.org', 'findle'],
  ['dleslist.com', 'dleslist'],
  ['listdle.com', 'listdle'],
  ['todaysdailies.com', 'todaysdailies'],
  ['browsergamesdaily.org', 'browsergamesdaily'],
  ['github.com', 'github'],
  ['youtube.com', 'youtube'],
  ['m.youtube.com', 'youtube'],
  ['youtu.be', 'youtube'],
  ['instagram.com', 'instagram'],
  ['l.instagram.com', 'instagram'],
  ['tiktok.com', 'tiktok'],
  ['vm.tiktok.com', 'tiktok']
]);
const allowed = new Set(['friend', ...sources.values()]);
export function sourceFor(tag, referrer) {
  if (allowed.has(tag)) return tag;
  if (referrer) {
    let url;
    try { url = new URL(referrer); } catch { return 'mosatess_web'; }
    const {protocol, hostname} = url;
    if (protocol === 'https:' || protocol === 'http:') {
      return sources.get(hostname.replace(/^www\./, '')) || 'mosatess_web';
    }
  }
  return 'mosatess_web';
}
