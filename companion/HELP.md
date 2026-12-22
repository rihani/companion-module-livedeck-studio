## LiveDeck

Controls **LiveDeck**, the vision mixer for iPad, iPhone, Mac and Android, over its control API. Buttons follow the mixer live: on-air and cued layouts, GO LIVE, recording, streaming and more.

More about LiveDeck: [manarlabs.com/apps/livedeck](https://manarlabs.com/apps/livedeck/)

### Set up LiveDeck

1. Open LiveDeck in **Studio** mode.
2. **Output → Web remote**: switch it on. The card shows the address and port, for example `http://192.168.1.20:8088`.
3. **Output → Control API**: copy the **API token**. If the token was ever shared, regenerate it there; every surface using the old one is signed out.
4. Keep LiveDeck in the foreground while you use Companion. iOS and iPadOS close the network listener when the app is in the background.

### Set up the connection in Companion

| Field                      | What to enter                                                                                                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Studio on this network** | Pick the Studio from the list. LiveDeck advertises itself over Bonjour (`_livedeck-api._tcp`).                                                                                             |
| **Address / Port**         | Or type the address and port shown on the Web remote card. The default port is **8088** on iPad / iPhone / Mac and **8090** on Android. If you changed the port in LiveDeck, use that one. |
| **API token**              | The token from Output → Control API. It is stored as a secret and is not included in exported configs.                                                                                     |
| **Poll every 2 s**         | Leave this off. The module listens to the Studio's event stream, so buttons update straight away. Turn it on only if a proxy or firewall blocks long-lived connections.                    |

### Actions

- **Switching:** Cue layout, Take layout to Program (with its own or a chosen transition), Take (cued to Program), Cut, Set default transition.
- **GO LIVE:** GO LIVE / stop (starts or stops every output ticked for GO LIVE, together; stopping, or a GO LIVE where nothing went on air, stops every output it started), GO LIVE: choose what it starts, GO LIVE: retry failed outputs (every failed one, or one output; only outputs ticked for GO LIVE are restarted).
- **Outputs:** Record, Stream (RTMP push), NDI output, HLS pull server. Each can be set to On, Off or Toggle.
- **PTZ:** Recall preset, Store preset, Pan / tilt (eight directions plus Stop, with a speed), Zoom in / out / stop, Zoom to (absolute 0–100%: 0 = widest, 100 = full tele; LiveDeck iOS 542 / Android vc259+). The camera is the on-air PTZ camera, a layout's first PTZ camera, or a specific slot (`program:1`, `<layoutId>:2`) in split layouts.
- **Phone camera:** Flip phone camera (front / back) — the Studio device's own camera on Program (iPhone / iPad from iOS 542, Android from vc260), or the satellite phone on air (iOS and Android).
- **Audio:** Mute channel, Solo channel, Channel fader, Master fader, Audio follows Program / manual, Monitor audio (the device speaker).
- **Run a Show:** Start (optionally recording and streaming), Next step, Go to step, End.
- **Talkback and satellites:** Talkback on / off (hold to talk), Who hears talkback (the satellite on air, all satellites, or one satellite), Message the satellites.
- **Program:** Program resolution (480p / 720p / 1080p), Program orientation (landscape / portrait), Auto switch-away when the on-air source drops, and its fallback layout.
- **Score** (needs a Studio with the Scoreboard): Add points (a negative number takes points off), Set a team's score, Game clock (start / stop / toggle / reset to the period length), Set the game clock (`m:ss`), Period next / previous, Bug on air (show / hide / toggle, for every score bug or one chosen bug), Scoreboard layout (cue / take), Undo, Swap sides, Final, Shot clock (reset / start / stop).
- **Fundraiser** (needs a Studio with the Fundraiser): Add a donation (amount in whole currency units, optional donor name), Quick donation (10 / 50 / 100 / 500, anonymous), Undo, Correct the totals (raised and/or donors), Show on air / Take off air / Toggle, Show gauge / numbers / both, Look (style A thermometer, B dial, C strip, D tote board, with a theme and bug corner, for the bug, the layout or both), Celebrate.
- **Schedules:** Cancel today's scheduled live (does nothing, and logs it, when nothing is counting down), Turn a schedule on / off, Skip its next run.
- **Automations** (needs a Studio with Automations): Run now (by name or id; tick _Test without doing it_ for a dry run), Press a button automation, Turn on / off / toggle, Stop a running automation (empty = all running), Cancel the stop countdown. Companion has no mixer mute action on purpose: LiveDeck changes an X32 / M32 desk only through an automation step.
- **Raw command (advanced):** any command from the Studio's API docs page (`http://<studio>:<port>/api`), as JSON. Text cards are addressed by their id from `GET /api/sources` — a fixed id that stays the same when the card's title changes — e.g. `{"action":"updateText","id":"<card id>","title":"Next up"}`.

### Feedbacks

Layout is on air · Layout is cued · Layout has a source that stopped sending · GO LIVE: on air · GO LIVE: output is ticked · Recording · Recording with no audio · Streaming · Stream connecting · NDI output on · HLS pull server on · Channel muted · Channel soloed · Audio follows Program · Program health: warning or worse · Program health: bad · Auto switch-away is on · Score: game clock is running · bug is on air (any, or one bug) · scoreboard is on air · game is final · between periods · period is N · team is leading · Fundraiser: bug is on air · minimum reached · goal reached · stretch goal reached.

### Variables

| Variable                                             | Meaning                                                                                  |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `live_layout`, `cued_layout`                         | Names of the on-air and cued layouts                                                     |
| `live`                                               | GO LIVE on air (Yes / No)                                                                |
| `recording`, `streaming`, `ndi_out`                  | Output state (Yes / No)                                                                  |
| `transition`                                         | Default transition                                                                       |
| `cpu`, `output_fps`                                  | Studio CPU % and Program output frame rate                                               |
| `health`, `health_text`, `offline_count`             | Worst health level, health chips, offline layouts                                        |
| `show`, `rundown_step`                               | Current show and rundown step (1-based)                                                  |
| `master_gain`, `quality`, `orientation`              | Master gain, Program resolution and orientation                                          |
| `failover`, `failover_target`                        | Auto switch-away and its fallback layout                                                 |
| `score_home`, `score_away`                           | Scores                                                                                   |
| `home_name`, `away_name`, `home_short`, `away_short` | Team names and short names                                                               |
| `clock`, `clock_running`, `shot`                     | Game clock (`7:42`, ticks on its own), running (Yes / No), shot clock                    |
| `period`, `period_label`, `status`                   | Period number, label (`Q2`, `1H`, `SET 3`), status (`HALF TIME`, `FINAL`; blank in play) |
| `sport`, `game_title`, `undo_label`                  | Sport, game title, what Undo would take back                                             |
| `bug_on`, `board_on`                                 | Score bug / scoreboard on air (Yes / No)                                                 |
| `fund_raised`, `fund_target`, `fund_togo`            | Fundraiser amounts with the currency symbol (`$18,450.00`)                               |
| `fund_pct`, `fund_donors`                            | Percent of the goal raised (rounded down), number of donors                              |
| `fund_latest`, `fund_undo_label`                     | Latest donation (`Fatima A. $100.00`), what Undo would take back                         |
| `viewers_total`, `viewers_peak`                      | People watching now (YouTube + Facebook) and the peak since the stream started           |
| `heat_level`, `heat_cpu`                             | Device heat (Normal / Warm / Hot / Critical) and the app CPU % of one core               |
| `heat_temp`, `heat_status`, `heat_headroom`          | Android only: battery °C, thermal status (None … Shutdown), headroom (1.00 = throttling) |
| `app_lang`, `app_lang_choice`                        | App language shown (en, ar, …) and Settings › Language (system or the picked code)       |
| `viewers_youtube`, `viewers_facebook`                | Watching on each platform. Only for lives LiveDeck created (one-tap); blank = unknown    |
| `osc_status`, `x32_status`, `mqtt_status`            | Automations › Connections: OSC listener, X32 / M32 desk and MQTT broker status           |
| `last_osc`                                           | Last OSC message the Studio received (`/cue/go 1 from 192.168.1.20`)                     |
| `x32_writes_allowed`, `x32_muted`                    | May automations change the desk (yes / no), what LiveDeck read as muted                  |
| `mixers_status`, `mixer1_name` … `mixer4_status`     | Every X32 / M32 mixer with its status, and each mixer’s name and status                  |
| `layout_count`, `layout_1_name` … `layout_16_name`   | Number of layouts and each layout's name                                                 |

### Presets

- **GO LIVE:** GO LIVE (red **● LIVE** while on air), Stop (hold for 2 seconds so it can't be pressed by accident), and one button per output to choose what GO LIVE starts.
- **Layouts:** one Take button and one Cue button per layout. Green = cued, red = on air, amber = a source in that layout stopped sending. These appear once the connection is up.
- **Switching:** Take, Cut.
- **Outputs:** Record (amber if recording with no audio), Stream (amber while connecting), NDI, HLS.
- **PTZ:** Presets 1–8 on the on-air camera (tap to recall, hold 2 s to store), pan / tilt arrows and zoom (move while held, stop on release), zoom to Wide / 50% / Tele, and Flip camera (Studio device or satellite).
- **Run a Show:** Start, Next (shows the step number), End.
- **Talkback:** Talk (hold), Talk to the satellite on air, Talk to all satellites.
- **Score:** each team's score button (green while it leads) with +1 / +2 / +3 / -1, the game clock (shows the time, green while running) with reset, next / previous period and shot clock reset, score bug on / off, scoreboard cue / take, one button per score bug, Undo, Swap sides and Final. Look for the **Score** section in the preset list.
- **Fundraiser:** quick +10 / +50 / +100 / +500, the amount raised and percent (amber, green, blue as the minimum, goal and stretch goal are reached), Undo, bug on / off (red while on air) and Celebrate. Look for the **Fundraiser** section in the preset list.
- **Automations:** one button per button automation on the Studio (amber, with its icon and name). Look for the **Automations** section in the preset list.
- **Status:** On air (layout name), Health (CPU and health level), Auto switch-away.

### Troubleshooting

- **Connection failure, "invalid or missing API token":** copy the token again from Output → Control API. A regenerated token signs out every surface using the old one.
- **Connection failure, timeout or "ECONNREFUSED":** check that Web remote is on, the address and port match the Web remote card, and Companion and LiveDeck are on the same network (VLANs and guest Wi-Fi often block device-to-device traffic). Try opening `http://<address>:<port>` in a browser on the Companion machine.
- **"No word from the Studio for 40 s":** LiveDeck went to the background or the device slept. Bring LiveDeck back to the foreground. The module reconnects by itself.
- **The Studio is missing from the list:** Bonjour does not cross subnets or some Wi-Fi setups. Type the address and port instead.
- **Layout presets or dropdowns are empty:** they are filled from the Studio once connected. Add or rename layouts in LiveDeck and they update by themselves.
- **PTZ does nothing:** the target layout must hold a PTZ-capable NDI camera. "Program" means the camera on air right now. Use a layout id or `layoutId:slot` for a fixed camera.
- **GO LIVE starts nothing:** tick the outputs for GO LIVE in LiveDeck (or with the "What GO LIVE starts" presets). An RTMP stream with no server set is skipped and the rest still start.

Support and bug reports: [github.com/rihani/companion-module-livedeck-studio/issues](https://github.com/rihani/companion-module-livedeck-studio/issues)
