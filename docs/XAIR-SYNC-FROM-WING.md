# Sync: WING improvements → Air Console (X-Air)

Written 22.12.2026 by the WING session. For the Air Console session. Read `docs/HANDOFF.md` first
(rules, principles, user). Talk to the user in Hebrew; every line starts with a Hebrew word.

The WING app got many UI improvements on 16.12 (commits `f93cbdd`, `af5204f`, `79b4cdf`, `18124d0`,
`d28637b`). The user wants the ones that fit the X-Air in Air Console too – **adapted to the X-Air,
not copied blindly**. Air Console's own designs win where they are better or mixer-specific
(its EQ with the analyser and build-up marks, UNDO, GR bars on the meters, MIXES squares, automix,
DCA home, fixed processor order). **Do not restyle the Air Console EQ.**

Reference code: `src/wing-console.html` – find each piece by the method / pref name given below
(line numbers drift). Air Console source: `src/xair-console.html`.

## How to work

1. Show the user this list in Hebrew, short, and say what you plan (he wants the plan before
   changes). He may drop items. Then do the whole approved list in one release.
2. Air Console's write rules stay as they are: every write through `set()` / `act()` (LIVE, a value
   the mixer reported, a hand gesture). All items below are display/UI; the only writes are
   mute-group toggles and gain – both already go through `set()`.
3. All are web updates (no `android-xair/**` change) except item 15.
4. Tests: `dev/xair-tests` (`python3 regen.py && node run.mjs`) + new checks for each item; a
   screenshot of the main screen in demo before and after; at 1180×640 and the short 520 height.

## The list (relevant to X-Air)

### Main screen

1. **Top bar order and frames.** Right to left: SENDS, MUTE, ROUTING, then FX, settings, then the rest
   (Air Console also has AUTO X·Y and CLEAR SOLO – keep them, place AUTO after settings).
   - Every top-bar button sits in its own frame (WING `.navbtn`: `background:linear-gradient(180deg,#2e2924,#1a1714);
     border:1.5px solid #5e4a2c;border-radius:10px`). PLAYER/REC keep their brass "hot" frame.
   - MUTE is an absolute 60×46 square just left of SENDS (`mgBtn`), **red lines and red text**
     (`color:#ff5a4a;border:1.5px solid #c0392b`), glowing red when any group is muted.
   - ROUTING is an absolute framed 60×46 button just left of MUTE (`rtBtn`), removed from the nav.
   - FX is the last nav button, its glyph centred, ~6 px from ROUTING (adjust the header content's
     `padding-right` by measuring, not by guessing).
   - The SENDS button's left edge lines up with the layer column below it (`sofBtn`).
2. **Mute groups row instead of the popup.** MUTE opens a row that slides in over the top bar
   (`mgRow`, clip-path like the sends row), not a modal. X-Air: 4 groups (`/config/mute/1-4`),
   each button "MUTE k" + its name if the mixer has one, red when on; tap = `set()` toggle.
   - The row also covers ROUTING. **PLAYER and REC stay visible at the left end of the row**
     (`prBtns()` reused in both places) – XR16/XR12 only, where `MODELS[..].rec`.
   - DCAs: keep them in the existing `renderMg` window – put a small "DCA" button at the end of the
     row that opens it (ask the user if he prefers DCA buttons in the row too).
   - Opening the row is not an edit: it may only *read* (re-ask `/config/mute/*`).
3. **Channels show their muted group.** When a mute group is on, the MUTE button of every strip that
   belongs to it (Air Console: the `grp/mute` bits) shows it while its own mute stays off.
   Setting with 3 choices + small picture each (`prefs.mgShow`): `orange` soft glow (**default**:
   `background:#3a2210;color:#ffc27a;border:1px solid #c9781e;box-shadow:0 0 9px rgba(233,140,40,.45)`),
   `red` (looks muted, brighter border), `blink` (CSS `@keyframes mgblink`, 1 s steps). WING: `let mgHit`
   in the strip, and the settings section "ערוצים בקבוצת מיוט מושתקת".
4. **Tap the chosen bus again leaves sends-on-faders** – in the top sends row (`sofRow`) too, not only
   in the MIXES squares.
5. **Layer buttons as pairs of squares** (`prefs.layerGrid`, default **on**): 2-column grid, colour bar on
   top, small kind label, big range. Mind the MIXES squares below – check that both fit at 520 high.
6. **Swipe on the name boxes changes layer** with a visible slide (WING `goBank`, `bankStep`, `swDown`,
   `swMove`, `swUp`, `swEat`; strips wrapped in `.bankmove`, the LR strip outside). A move cancels the
   tap/long press on the name box; past the ends the movement resists (`dx/4`); in sends mode it skips
   layers that have no sends.
7. **MUTE above SOLO with the level inside the fader** (`prefs.msStack`, default **on**). Air Console already
   has `prefs.soloUnder` – merge into it: when stacked, the dB text (`.dbr`) moves inside the fader at the
   bottom (`position:absolute;bottom:1px`) and the fader gets the height back.

### Sends window (long press beside the knob)

8. **Pinned fader** (`prefs.pinSend[i]`, WING `renderSends`): PIN FADER / CHOOSE… / UNPIN in the left
   menu; choose mode puts a PIN overlay on each send column; the pinned send column (96 px) sits next to
   the strip's own column. Window a bit wider with margins kept (WING: `left:34px;width:DW-68`, send
   faders 52 px, menu 108 px). X-Air has 10 sends in one page, so check it fits; if not, ask.
   - WING's swipe between send banks is **not** needed (one page on X-Air).

### Strip screens

9. **Fine gain window**: long press (480 ms, cancelled by a 7 px move) on the GAIN fader in HOME and
   CONFIG opens `renderGainFine`: big fader, a wheel and ▲▼ step buttons (`gfStep`), a gear with speeds.
   Hebrew titles in this order: מהירות הגלגלת, מהירות הפיידר בחלון הזה, מהירות פיידר הגיין במסך הערוץ
   (`GAINSPD = [[0.25,'עדין מאוד'],[0.5,'עדין'],[1,'רגיל'],[1.6,'מהיר']]`, prefs `gfWheel`, `gfFader`,
   `gainSpd`). Also a row in Settings "מהירות גרירת פיידר הגיין (HOME ו-CONFIG)". Every step through `set()`.
10. **EQ full screen**: a floating button at the graph's top right (54×46, gold border, `IC.full` /
    `IC.unfull`) toggles a full-screen graph; the same floating button on the HOME EQ tile opens the EQ
    screen already in full screen. Air Console has no EQ full screen yet – add it **without changing the
    EQ's look** (analyser, build-up marks and LC handle must work the same full screen).
11. **HOME insert tile as a square with the effect's picture**: X-Air has one insert per strip, so one
    square: `fxThumb` of the slot's effect, "FX n · name", an on dot, or "EMPTY". Tap = INSERT tab.
    Use a ternary (`a ? html… : ''`) – WING showed a stray "0" with `a && html…`.

### Routing

12. **Routing lists as pairs of squares** (`prefs.routeGrid`, default **on**, CSS `.rgrid` 2 columns, 80 px rows)
    where Air Console's routing has a group list; and a filter row "הצג: הכל / בשימוש / פנויות" inside the
    outputs content, never under the tabs. Check what fits the X-Air routing screen; skip if it has no such list.

### Settings

13. **Settings with small pictures**: each look option shows a tiny drawing of the result (WING sections
    "כפתורי השכבות במסך הראשי", "כפתורי MUTE ו-SOLO במסך הראשי", "רשימת הקבוצות בראוטינג",
    "ערוצים בקבוצת מיוט מושתקת"; helper `opt(on, title, text, onClick, picture)`).
14. **Defaults for a new install**: layer squares on, MUTE above SOLO on, routing squares on,
    mute-group display orange. Existing saved prefs win (`{...D, ...saved}`).

### APK (optional, needs a reinstall – ask first)

15. Launcher icon with the app's name drawn inside (WING: "WING" in brass `#F3C27A` strokes above three
    fader slots, `ic_launcher_foreground.xml`). For Air Console e.g. "AIR". Only together with another APK change.

## Not relevant (skip)

CHAIN drag (X-Air order is fixed), send-bank swipe in the sends window, SCENE pill, WING icons/CUST LINK,
Triple DEQ, WING player panels already planned separately.

## Worth telling the user (the other way)

Air Console has things the WING app lacks: UNDO, compressor GR on every strip meter, analyser with marked
build-ups and a calm slow window, effect double-tap reset, fast mixer discovery. He may want them in the
WING app later – mention it once, do not port from that session.

---

# Part 2 (22.12.2026, later): fine fader drag with a wheel – port to Air Console

The user loved this in the WING app and wants it in **every fader** of Air Console too (version 0.9.x).
WING commits: `0f2134d` and the one after it ("fine drag in every fader"). Reference code in `src/wing-console.html`:
`fineSpd`, `capOff`, `fwOv`, `fwEnd`, `faderDown`/`faderMove`/`faderUp`, `vfader`, `sdDown`/`sdMove`, `gainDown`/`gainMove`,
the send faders of `renderSends`, CSS `.fwon .cap`. Test: `dev/tests/t126.mjs`, `t127.mjs`.

## What it does (his words: drag on the knob = normal; drag beside the knob = slow, "like the gain wheel")

- Finger lands **on the knob** (the knob's wide hit area, as today) and moves: normal speed. Unchanged.
- Finger lands **beside the knob** (above or below it – the area where a still long press opens the sends window)
  and **moves** more than ~5 px: fine drag. The origin is reset at that moment (no jump), the value moves at
  `fineSpd()` × the normal speed (default 0.25), and a **wheel is drawn over the fader** while the finger is down:
  dark ridged wheel, notches that roll with the finger, blue frame and centre line, "FINE" on top (`fwOv`). The knob is
  drawn above the wheel with a blue glow (`.fwon .cap{z-index:7;...}`, class added to the fader button while the wheel shows).
  Releasing removes the wheel.
- **Still long press beside the knob** (no move): opens the sends window exactly as before. **Short tap beside the knob**:
  opens the strip as before. Double tap on the knob: reset as before. A move cancels the long press, as before.
- On a send fader inside the sends window, a still tap beside the knob no longer jumps the send there (does nothing –
  safer live). On the knob it follows the finger as before.
- Horizontal faders (sideways sends): the same, the wheel rolls sideways.
- Gain faders (HOME, CONFIG): beside the knob + move = fine (gain speed × fine speed); still long press still opens
  the fine gain window.
- Setting (Settings, one row, Hebrew): "גרירה עדינה של פיידר מחוץ לכפתור" – כבוי / עדין מאוד / עדין / בינוני =
  `prefs.fdrFine` 0 / 0.12 / 0.25 / 0.45, default 0.25. Off = the old behaviour. Text under it:
  "גוררים על הכפתור של הפיידר: תנועה רגילה. גוררים מעל או מתחת לכפתור: תנועה איטית עם גלגלת. לחיצה ארוכה בלי תנועה
  עדיין פותחת את חלון השליחות."

## Where in Air Console

Air Console is simpler: almost every fader goes through one `faderDown(spec, e, T, FH)` / `faderMove` / `faderUp`
(main strips, sends window, sends tab, HOME/CONFIG channel fader, gain via `spec.longOpen`). So:
1. In `faderDown`, `fine = !onCap && fineSpd() > 0` (onCap is already computed there). Keep its existing "still long press on
   the knob = slow ×4" (`slow`) – it is a different gesture and stays.
2. In `faderMove`, when `fine`: on the first move past the threshold reset `f.y` and show the wheel; after that use
   `dy * fineSpd()`; keep going through `set()` only (LIVE, reported value, hand action – unchanged rules).
3. `faderUp` and pointer-cancel remove the wheel.
4. `${this.fwOv(key)}` inside each fader button (key = the fader's path is simplest).
5. Other drag faders that do not use `faderDown` (fine gain window fader – skip, it is already fine; the `hsDown` sideways
   sliders, `bd` bars, effect faders `ffader`): apply the same rule where there is a drawn knob; ask the user about the
   effect faces before changing them.
6. The X-Air has no bus→bus sends; nothing else from the WING change applies.

Tests: on the knob = normal delta; beside the knob = about a quarter; wheel shown during the drag and gone after;
still long press beside the knob still opens the sends window; live: a fine drag sends only that fader; walking the
screens sends nothing.
