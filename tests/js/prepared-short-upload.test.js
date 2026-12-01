"use strict";
// A Short the owner approved in conversation and that was assembled outside the pipeline (docs: STATUS.md, POV format
// test) is uploaded by a manual-only workflow. The uploader accepts it only when PREPARED_SHORT_SLUG names exactly that
// slug, and schedules it at the channel's next free 21:00 Istanbul slot without a quality-gate record. Scheduled runs,
// the SLA watchdog and every other workflow never set PREPARED_SHORT_SLUG.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const ROOT = path.join(__dirname, "..", "..");
const Channel = require("../../core/channel-context");
const ib = Channel.getChannel("impossible-brief");
const WF = path.join(ROOT, ".github", "workflows", "upload-prepared-short.yml");

const upload = (slug, extra = {}) => cp.spawnSync(process.execPath, [path.join(ROOT, "youtube-yukle.js"), "--channel", "impossible-brief", slug],
  { cwd: ROOT, encoding: "utf8", env: { PATH: process.env.PATH, HOME: process.env.HOME, ...extra }, timeout: 60000 });

test("uploader accepts a prepared Short only for the slug named in PREPARED_SHORT_SLUG", (t) => {
  const slug = `zz-prepared-test-${process.pid}`; const base = path.join(ib.paths.production, slug);
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  fs.mkdirSync(path.join(base, "Videos"), { recursive: true });
  fs.writeFileSync(path.join(base, "konu.json"), JSON.stringify({ channel: "impossible-brief", slug, format: "short" }));
  fs.writeFileSync(path.join(base, "Videos", `${slug}.mp4`), "prepared bytes");
  let r = upload(slug, { PREPARED_SHORT_SLUG: "another-slug" });
  assert.equal(r.status, 17, r.stderr); assert.match(r.stderr, /LEGACY_UPLOAD_REFUSED/);
  r = upload(slug, { PREPARED_SHORT_SLUG: slug });
  assert.notEqual(r.status, 17, r.stderr); assert.doesNotMatch(r.stderr, /LEGACY_UPLOAD_REFUSED/);
});

test("uploader schedules a prepared Short at the next 21:00 slot without a quality-gate record", () => {
  const src = fs.readFileSync(path.join(ROOT, "youtube-yukle.js"), "utf8");
  assert.match(src, /const prepared = !!process\.env\.PREPARED_SHORT_SLUG && process\.env\.PREPARED_SHORT_SLUG === IS;/);
  assert.match(src, /if \(prepared && !kapiKarari\) kapiKarari = "OWNER_APPROVED_PREPARED";/);
  assert.match(src, /kapiKarari && \(prepared \|\| \(plan\.gates \|\| \[\]\)\.includes\(kapiKarari\)\)/);
  // the later defense-in-depth check (QUALITY_NOT_PUBLISHABLE) lets exactly this decision through, only for the prepared slug
  assert.match(src, /if \(kapiKarari && kapiKarari !== "PUBLISH" && !\(prepared && kapiKarari === "OWNER_APPROVED_PREPARED"\)\) \{/);
  // a prepared Short carries no pipeline narration record (music only; the owner approved the MP4 itself)
  assert.match(src, /const sesOnay = prepared \? \{ ok: true \} : require\("\.\/lib\/shorts-tts"\)\.uploadAllowed\(CHANNEL, BASE\);/);
});

test("workflow: manual only, IB only, media from its own branch, state committed, shared concurrency", () => {
  const wf = fs.readFileSync(WF, "utf8");
  assert.match(wf, /^on:\n  workflow_dispatch:\n/m);
  assert.doesNotMatch(wf, /schedule:|repository_dispatch:|push:|pull_request/);
  assert.match(wf, /group: portfolio-production/);
  assert.match(wf, /ref: media\/prepared-shorts/);
  assert.match(wf, /PREPARED_SHORT_SLUG: \$\{\{ inputs\.slug \}\}/);
  assert.match(wf, /node youtube-yukle\.js --channel impossible-brief "\$PREPARED_SHORT_SLUG"/);
  assert.match(wf, /IB_YT_REFRESH_TOKEN: \$\{\{ secrets\.IB_YT_REFRESH_TOKEN \}\}/);
  assert.match(wf, /git pull --rebase --autostash origin main && git push/);
  // no other workflow sets the variable
  for (const f of fs.readdirSync(path.dirname(WF))) if (f !== path.basename(WF)) assert.doesNotMatch(fs.readFileSync(path.join(path.dirname(WF), f), "utf8"), /PREPARED_SHORT_SLUG/, f);
});
