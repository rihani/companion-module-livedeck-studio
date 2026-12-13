import { liveNow, type CompactState } from './api.js'
import type LiveDeckInstance from './main.js'

/** Up to this many layouts get a `layout_<n>_name` variable. */
export const LAYOUT_SLOTS = 16

type LayoutNameVars = { [K in `layout_${number}_name`]: string }

export type VariablesSchema = {
	live_layout: string
	cued_layout: string
	live: string
	transition: string
	recording: string
	streaming: string
	ndi_out: string
	cpu: number
	output_fps: number
	health: string
	health_text: string
	offline_count: number
	show: string
	rundown_step: string
	master_gain: string
	quality: string
	orientation: string
	failover: string
	failover_target: string
	layout_count: number
	score_home: number
	score_away: number
	last_scorer: string
	home_name: string
	away_name: string
	home_short: string
	away_short: string
	clock: string
	clock_running: string
	shot: string
	period: number
	period_label: string
	status: string
	sport: string
	game_title: string
	undo_label: string
	bug_on: string
	board_on: string
	fund_raised: string
	fund_pct: number
	fund_target: string
	fund_togo: string
	fund_donors: number
	fund_latest: string
	fund_undo_label: string
	fb_state: string
	fb_status: string
	fb_signed_in: string
	fb_account: string
	fb_login_state: string
	fb_code: string
	fb_target: string
	fb_privacy: string
	fb_audience_applied: string
	fb_audience_warning: string
	viewers_total: string
	viewers_youtube: string
	viewers_facebook: string
	viewers_peak: string
	heat_level: string
	heat_temp: string
	heat_status: string
	heat_headroom: string
	heat_cpu: string
	osc_status: string
	x32_status: string
	mqtt_status: string
	last_osc: string
	x32_writes_allowed: string
	x32_muted: string
	mixers_status: string
	mixer1_name: string
	mixer1_status: string
	mixer2_name: string
	mixer2_status: string
	mixer3_name: string
	mixer3_status: string
	mixer4_name: string
	mixer4_status: string
	app_lang: string
	app_lang_choice: string
	next_schedule_name: string
	next_schedule_time: string
	schedule_countdown: string
	fb_remember: string
	yt_state: string
	yt_status: string
	yt_signed_in: string
	yt_channel: string
	yt_login_state: string
	yt_code: string
	yt_privacy: string
} & LayoutNameVars

export function UpdateVariableDefinitions(self: LiveDeckInstance): void {
	const defs: Record<string, { name: string }> = {
		live_layout: { name: 'On-air layout name' },
		cued_layout: { name: 'Cued layout name' },
		live: { name: 'GO LIVE: on air (Yes/No)' },
		transition: { name: 'Default transition' },
		recording: { name: 'Recording (Yes/No)' },
		streaming: { name: 'Streaming (Yes/No)' },
		ndi_out: { name: 'NDI output (Yes/No)' },
		cpu: { name: 'Studio CPU %' },
		output_fps: { name: 'Program output fps' },
		health: { name: 'Worst health level (ok/warn/bad)' },
		health_text: { name: 'Health chips, joined' },
		offline_count: { name: 'Layouts with an offline source' },
		show: { name: 'Current show' },
		rundown_step: { name: 'Rundown step (1-based, blank when not running)' },
		master_gain: { name: 'Master gain' },
		quality: { name: 'Program resolution' },
		orientation: { name: 'Program orientation' },
		failover: { name: 'Auto switch-away (On/Off)' },
		failover_target: { name: 'Auto switch-away fallback layout' },
		layout_count: { name: 'Number of layouts' },
	}
	Object.assign(defs, {
		score_home: { name: 'Score: home' },
		score_away: { name: 'Score: away' },
		last_scorer: { name: 'Score: last scorer (#10 Silva)' },
		home_name: { name: 'Score: home team name' },
		away_name: { name: 'Score: away team name' },
		home_short: { name: 'Score: home short name' },
		away_short: { name: 'Score: away short name' },
		clock: { name: 'Score: game clock (7:42, ticks locally)' },
		clock_running: { name: 'Score: game clock running (Yes/No)' },
		shot: { name: 'Score: shot clock' },
		period: { name: 'Score: period number' },
		period_label: { name: 'Score: period label (Q2, 1H, SET 3)' },
		status: { name: 'Score: status (HALF TIME, FINAL, blank in play)' },
		sport: { name: 'Score: sport' },
		game_title: { name: 'Score: game title' },
		undo_label: { name: 'Score: what Undo would take back' },
		bug_on: { name: 'Score: bug on air (Yes/No)' },
		board_on: { name: 'Score: scoreboard on air (Yes/No)' },
	})
	Object.assign(defs, {
		fund_raised: { name: 'Fundraiser: raised (with currency symbol)' },
		fund_pct: { name: 'Fundraiser: percent of the goal raised' },
		fund_target: { name: 'Fundraiser: goal' },
		fund_togo: { name: 'Fundraiser: still to go' },
		fund_donors: { name: 'Fundraiser: number of donors' },
		fund_latest: { name: 'Fundraiser: latest donation (Fatima A. $100)' },
		fund_undo_label: { name: 'Fundraiser: what Undo would take back' },
		fb_state: { name: 'Facebook Live: idle / connecting / live / failed' },
		fb_status: { name: 'Facebook Live: status line' },
		fb_signed_in: { name: 'Facebook: signed in (Yes/No)' },
		fb_account: { name: 'Facebook: account name' },
		fb_login_state: { name: 'Facebook login: signedOut / waiting / signedIn / failed' },
		fb_code: { name: 'Facebook login: code to enter at facebook.com/device (Apple TV, while waiting)' },
		fb_target: { name: 'Facebook: where it goes live (timeline or Page name)' },
		fb_privacy: { name: 'Facebook: who can see a timeline live (public / friends / only_me)' },
		fb_audience_applied: {
			name: 'Facebook: who Facebook says sees the current timeline live (empty = Facebook did not say)',
		},
		fb_audience_warning: { name: 'Facebook: notice when Facebook narrowed the audience (empty = none)' },
		yt_state: { name: 'YouTube Live: idle / connecting / waiting / live / failed' },
		yt_status: { name: 'YouTube Live: status line' },
		yt_signed_in: { name: 'YouTube: signed in (Yes/No)' },
		yt_channel: { name: 'YouTube: channel name' },
		yt_login_state: { name: 'YouTube sign-in: signedOut / waiting / signedIn / failed' },
		yt_code: { name: 'YouTube sign-in: code to enter at google.com/device (Apple TV, while waiting)' },
		yt_privacy: { name: 'YouTube: who can watch (public / unlisted / private)' },
		viewers_total: { name: 'Viewers: watching now, YouTube + Facebook (empty = unknown; one-tap lives only)' },
		viewers_youtube: { name: 'Viewers: watching on YouTube (empty = unknown or hidden)' },
		viewers_facebook: { name: 'Viewers: watching on Facebook (empty = unknown)' },
		viewers_peak: { name: 'Viewers: peak total since the stream started (empty = unknown)' },
		heat_level: { name: 'Device heat: Normal / Warm / Hot / Critical (empty = older Studio)' },
		heat_temp: { name: 'Device heat: battery temperature °C (Android only; empty on Apple)' },
		heat_status: { name: 'Device heat: Android thermal status (None … Shutdown; empty on Apple)' },
		heat_headroom: {
			name: 'Device heat: thermal headroom, 10 s forecast (Android 11+; 1.00 = throttling; empty = unknown)',
		},
		heat_cpu: { name: 'Device heat: app CPU % of one core (can exceed 100)' },
		osc_status: {
			name: 'Automations › Connections: OSC listener status (e.g. Listening on port 8000; Off; empty = older Studio)',
		},
		x32_status: { name: 'Automations › Connections: X32 / M32 desk status (e.g. Connected to 192.168.1.50; Off)' },
		mqtt_status: { name: 'Automations › Connections: MQTT broker status (e.g. Connected to broker.local; Off)' },
		last_osc: {
			name: 'Automations › Connections: last OSC message the Studio received (e.g. /cue/go 1 from 192.168.1.20)',
		},
		x32_writes_allowed: {
			name: 'Automations › X32: may LiveDeck’s “X32: mute / unmute” step change this desk (yes / no; empty = older Studio)',
		},
		x32_muted: {
			name: 'Automations › X32: what LiveDeck read as muted on the desk (e.g. Ch 03 · Choir, Bus 01 · Outside; “none”)',
		},
		mixers_status: {
			name: 'Automations › Mixers: every X32 / M32 mixer and its status (e.g. Masjid X32: connected · Hall M32: offline; empty = none or older Studio)',
		},
		mixer1_name: { name: 'Automations › Mixers: name of mixer 1 (empty = no mixer 1)' },
		mixer1_status: {
			name: 'Automations › Mixers: status of mixer 1 (connected, offline, off, connecting; empty = no mixer 1)',
		},
		mixer2_name: { name: 'Automations › Mixers: name of mixer 2 (empty = no mixer 2)' },
		mixer2_status: {
			name: 'Automations › Mixers: status of mixer 2 (connected, offline, off, connecting; empty = no mixer 2)',
		},
		mixer3_name: { name: 'Automations › Mixers: name of mixer 3 (empty = no mixer 3)' },
		mixer3_status: {
			name: 'Automations › Mixers: status of mixer 3 (connected, offline, off, connecting; empty = no mixer 3)',
		},
		mixer4_name: { name: 'Automations › Mixers: name of mixer 4 (empty = no mixer 4)' },
		mixer4_status: {
			name: 'Automations › Mixers: status of mixer 4 (connected, offline, off, connecting; empty = no mixer 4)',
		},
		app_lang: {
			name: 'App language shown on the Studio (en, ar, de, es, fr, hi, id, it, pt, tr, ur, zh; empty = older Studio)',
		},
		app_lang_choice: { name: 'Settings › Language on the Studio: system or the picked code (e.g. pt-BR, zh-Hans)' },
		next_schedule_name: { name: 'Schedule: name of the next scheduled live (empty = none)' },
		next_schedule_time: { name: 'Schedule: when the next scheduled live starts (e.g. Fri 13:00; empty = none)' },
		schedule_countdown: {
			name: 'Schedule: seconds until the scheduled live goes out (LIVE while it runs; empty = none)',
		},
		fb_remember: { name: 'Facebook: go live without asking (Yes/No)' },
	})
	for (let i = 1; i <= LAYOUT_SLOTS; i++) defs[`layout_${i}_name`] = { name: `Layout ${i} name` }
	self.setVariableDefinitions(defs as never)
}

export function variableValues(s: CompactState): Partial<VariablesSchema> {
	const name = (id?: string) => (s.layouts ?? []).find((l) => l.id === id)?.name ?? ''
	const levels = (s.health ?? []).map((h) => h.level)
	const worst = levels.includes('bad') ? 'bad' : levels.includes('warn') ? 'warn' : 'ok'
	const v: Record<string, string | number> = {
		live_layout: name(s.liveLayout),
		cued_layout: name(s.cuedLayout),
		live: liveNow(s) ? 'Yes' : 'No',
		transition: s.takeStyle ?? '',
		recording: s.out?.rec ? 'Yes' : 'No',
		streaming: s.out?.rtmp ? 'Yes' : 'No',
		ndi_out: s.out?.ndi ? 'Yes' : 'No',
		health: worst,
		health_text: (s.health ?? []).map((h) => h.text).join(' · '),
		offline_count: (s.offlineLayouts ?? []).length,
		show: s.currentShow ?? '',
		rundown_step: s.rundownIndex !== undefined && s.rundownIndex >= 0 ? String(s.rundownIndex + 1) : '',
		master_gain: s.master !== undefined ? String(s.master) : '',
		quality: s.quality ?? '',
		orientation: s.portrait ? 'Portrait' : 'Landscape',
		failover: s.failoverOn ? 'On' : 'Off',
		failover_target: s.failoverTarget ? name(s.failoverTarget) : 'Previous layout',
		layout_count: (s.layouts ?? []).length,
	}
	// CPU / fps: the event stream may carry them at the top level, the full state under `stats`,
	// and newer Studios only in the CPU health chip ("CPU 42%"). Unknown → keep the last value.
	const cpuChip = (s.health ?? []).find((h) => h.id === 'cpu')?.text.match(/(\d+(?:\.\d+)?)\s*%/)
	const cpu = s.cpu ?? s.stats?.cpu ?? (cpuChip ? Number(cpuChip[1]) : undefined)
	if (cpu !== undefined && Number.isFinite(Number(cpu))) v.cpu = Math.round(Number(cpu))
	const fps = s.outputFps ?? s.stats?.outputFps
	if (fps !== undefined && Number.isFinite(Number(fps))) v.output_fps = Math.round(Number(fps))
	for (let i = 1; i <= LAYOUT_SLOTS; i++) v[`layout_${i}_name`] = s.layouts?.[i - 1]?.name ?? ''
	// Viewer counts: a number, or '' when the Studio does not know (stream-key outputs, hidden count, not live).
	const n = (x?: number | null) => (typeof x === 'number' && Number.isFinite(x) ? String(Math.round(x)) : '')
	v.viewers_total = n(s.viewers?.total)
	v.viewers_youtube = n(s.viewers?.youtube)
	v.viewers_facebook = n(s.viewers?.facebook)
	v.viewers_peak = n(s.viewers?.peak)
	// Debug window heat line (same keys on iOS and Android; tempC / status / headroom are Android-only).
	const h = s.heat
	const HEAT_WORD: Record<string, string> = {
		normal: 'Normal',
		fair: 'Warm',
		serious: 'Hot',
		critical: 'Critical',
		unknown: 'Unknown',
	}
	const cap = (x?: string) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : '')
	v.heat_level = h?.level ? (HEAT_WORD[h.level] ?? h.level) : ''
	v.heat_temp = typeof h?.tempC === 'number' && Number.isFinite(h.tempC) ? h.tempC.toFixed(1) : ''
	v.heat_status = cap(h?.status)
	v.heat_headroom = typeof h?.headroom === 'number' && Number.isFinite(h.headroom) ? h.headroom.toFixed(2) : ''
	v.heat_cpu = n(h?.cpu)
	v.app_lang = s.lang ?? ''
	v.app_lang_choice = s.langChoice ?? ''
	const ns = s.nextSchedule
	v.next_schedule_name = ns?.name ?? ''
	if (ns && typeof ns.start === 'number') {
		const d = new Date(ns.start * 1000)
		const day = d.toLocaleDateString('en-AU', { weekday: 'short' })
		v.next_schedule_time = `${day} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
	} else v.next_schedule_time = ''
	const cd = s.scheduleCountdown
	v.schedule_countdown = cd ? (cd.running ? 'LIVE' : String(cd.secondsLeft ?? '')) : ''
	const fb = s.facebook
	if (fb) {
		v.fb_state = fb.state ?? ''
		v.fb_status = fb.status ?? ''
		v.fb_signed_in = fb.signedIn ? 'Yes' : 'No'
		v.fb_account = fb.account ?? ''
		v.fb_login_state = fb.login?.state ?? ''
		v.fb_code = fb.login?.state === 'waiting' ? (fb.login.userCode ?? '') : ''
		v.fb_target = fb.target?.name ?? ''
		v.fb_privacy = fb.privacy ?? ''
		v.fb_audience_applied = fb.audienceApplied ?? ''
		v.fb_audience_warning = fb.audienceWarning ?? ''
		v.fb_remember = fb.askFirst === false ? 'Yes' : 'No'
	}
	const yt = s.youtube
	if (yt) {
		v.yt_state = yt.state ?? ''
		v.yt_status = yt.status ?? ''
		v.yt_signed_in = yt.signedIn ? 'Yes' : 'No'
		v.yt_channel = yt.channel ?? ''
		v.yt_login_state = yt.login?.state ?? ''
		v.yt_code = yt.login?.state === 'waiting' ? (yt.login.userCode ?? '') : ''
		v.yt_privacy = yt.privacy ?? ''
	}
	return v as Partial<VariablesSchema>
}

/** a23 (API 1.22): Automations › Connections status lines, from GET /api/automation (re-read every 15 s with the Button list). */
export type AutoConnStatus = { state?: string; text?: string }
export function connectionVariableValues(r: {
	oscStatus?: AutoConnStatus
	x32Status?: AutoConnStatus
	mqttStatus?: AutoConnStatus
	lastOSC?: { text?: string; address?: string; from?: string } | null
	x32?: AutoX32 | null
	/** a26 (API 1.24, several mixers): automations.mixers[] */
	mixers?: { name?: string; status?: AutoConnStatus }[] | null
}): Partial<VariablesSchema> {
	const t = (x?: AutoConnStatus) => x?.text ?? ''
	const l = r.lastOSC
	const x = r.x32
	// a24 (API 1.23): read-only status. Companion has NO X32 mute action on purpose: LiveDeck changes a desk only through an
	// automation's "X32: mute / unmute" step, on a desk the user allowed, with read-back (Companion can talk to the desk itself).
	const muted = (x?.targets ?? [])
		.filter((g) => g.muted === true)
		.map((g) => (g.name ? `${g.label ?? g.id} · ${g.name}` : (g.label ?? g.id)))
	// a26 (API 1.24): several mixers. x32_status stays = the first mixer (automations.x32Status).
	const word = (st?: string) =>
		st === 'connected'
			? 'connected'
			: st === 'error'
				? 'offline'
				: st === 'off'
					? 'off'
					: st === 'starting'
						? 'connecting'
						: (st ?? '')
	const ms = (r.mixers ?? []).map((m) => ({ name: m.name ?? '', status: word(m.status?.state) }))
	const mv: Partial<VariablesSchema> = {
		mixers_status: ms.map((m) => `${m.name}: ${m.status}`).join(' · '),
	}
	for (let i = 1; i <= 4; i++) {
		const m = ms[i - 1]
		mv[`mixer${i}_name` as 'mixer1_name'] = m?.name ?? ''
		mv[`mixer${i}_status` as 'mixer1_status'] = m?.status ?? ''
	}
	return {
		...mv,
		osc_status: t(r.oscStatus),
		x32_status: t(r.x32Status),
		mqtt_status: t(r.mqttStatus),
		last_osc: l ? `${l.text ?? l.address ?? ''}${l.from ? ` from ${l.from}` : ''}` : '',
		x32_writes_allowed: x && typeof x.writesAllowed === 'boolean' ? (x.writesAllowed ? 'yes' : 'no') : '',
		x32_muted: x && x.connected && x.targets ? (muted.length ? muted.join(', ') : 'none') : '',
	}
}
export type AutoX32 = {
	connected?: boolean
	writesAllowed?: boolean
	targets?: { id: string; label?: string; name?: string; muted?: boolean | null }[]
}
