import { useEffect, useMemo, useState } from 'react'
import TeamIcon from './TeamIcon.jsx'

const DATA_URL = '/resources/game_week_forecasts.json'

// Chances that round below 0.1% are left blank.
const pct = (p) => (p >= 0.0005 ? (p * 100).toFixed(1) : '')

const signed = (x) => (x > 0 ? '+' : '') + x.toFixed(1)

// Columns shown in narrow mode, read straight from each team's forecast.
const SUMMARY = [
  { key: 'win_league', label: 'Title', title: 'Chance of winning the league', zone: 'zone-top' },
  { key: 'champions_league', label: 'UCL', title: 'Chance of Champions League qualification', zone: 'zone-top' },
  { key: 'relegation', label: 'Rel', title: 'Chance of relegation', zone: 'zone-bottom' },
]

function OddsCell({ p, zone, title }) {
  return (
    <td className={`pos-col ${zone}${p > 0.36 ? ' strong' : ''}`} style={{ '--p': Math.sqrt(p) }} title={title}>
      {pct(p)}
    </td>
  )
}

function weekLabel(gw) {
  if (gw.game_week === 0 || !gw.last_match_date) return 'Pre-season'
  const date = new Date(gw.last_match_date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
  return `${date} (week ${gw.game_week})`
}

// Forecast table for one league / season / game week, read from game_week_forecasts.json.
// Rows: teams ordered by expected points, then expected goal difference. Columns: current points, expected points,
// then the chance of finishing in each position. Zones come from the season's data.
export default function SeasonForecast() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [leagueIdx, setLeagueIdx] = useState(0)
  const [seasonIdx, setSeasonIdx] = useState(null)
  const [weekIdx, setWeekIdx] = useState(null)
  // Wide shows every finishing position; narrow shows title / UCL / relegation only.
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 48em)').matches)

  useEffect(() => {
    fetch(DATA_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))))
      .then(setData)
      .catch((e) => setError(e.message))
  }, [])

  const league = data?.leagues[leagueIdx]
  const seasons = league?.seasons ?? []
  const season = seasons[seasonIdx ?? seasons.length - 1]
  const weeks = season?.game_weeks ?? []
  const week = weeks[weekIdx ?? weeks.length - 1]
  const teams = useMemo(
    () => [...(week?.teams ?? [])].sort(
      (a, b) => b.expected_points - a.expected_points || b.expected_goal_difference - a.expected_goal_difference
    ),
    [week]
  )

  const zones = useMemo(() => {
    const z = season?.zones ?? {}
    const top = z.champions_league ?? 4
    const bottom = (z.relegation ?? 3) + (z.relegation_playoff ?? 0)
    return { top, bottom }
  }, [season])

  if (error) return <p>Could not load the forecast data ({error}).</p>
  if (!data) return <p>Loading forecast…</p>

  const n = teams.length
  const zoneOf = (pos) => (pos <= zones.top ? 'zone-top' : pos > n - zones.bottom ? 'zone-bottom' : '')

  const pickLeague = (i) => { setLeagueIdx(i); setSeasonIdx(null); setWeekIdx(null) }
  const pickSeason = (i) => { setSeasonIdx(i); setWeekIdx(null) }

  return (
    <div className={`forecast ${wide ? 'forecast-wide' : 'forecast-narrow'}`}>
      <div className="forecast-controls">
        <label>
          League
          <select value={leagueIdx} onChange={(e) => pickLeague(+e.target.value)}>
            {data.leagues.map((l, i) => <option key={l.league} value={i}>{l.league}</option>)}
          </select>
        </label>
        <label>
          Season
          <select value={seasonIdx ?? seasons.length - 1} onChange={(e) => pickSeason(+e.target.value)}>
            {seasons.map((s, i) => <option key={s.label} value={i}>{s.label}</option>)}
          </select>
        </label>
        <label>
          Date
          <select value={weekIdx ?? weeks.length - 1} onChange={(e) => setWeekIdx(+e.target.value)}>
            {weeks.map((w, i) => <option key={w.game_week} value={i}>{weekLabel(w)}</option>)}
          </select>
        </label>
        <div className="forecast-toggle" role="group" aria-label="Table width">
          <button type="button" className={wide ? 'active' : ''} onClick={() => setWide(true)}>Full</button>
          <button type="button" className={wide ? '' : 'active'} onClick={() => setWide(false)}>Outcomes</button>
        </div>
      </div>

      <div className="forecast-scroll">
        <table className="forecast-table">
          <thead>
            <tr>
              <th className="team-col">Team</th>
              <th title="Current points">Pts</th>
              <th title="Expected final points">xPts</th>
              <th title="Expected final goal difference">xGD</th>
              <th title="Attack rating">Att</th>
              <th title="Defence rating">Def</th>
              {wide
                ? teams.map((_, i) => (
                    <th key={i} className={`pos-col ${zoneOf(i + 1)}`}>{i + 1}</th>
                  ))
                : SUMMARY.map((c) => (
                    <th key={c.key} className={`pos-col ${c.zone}`} title={c.title}>{c.label}</th>
                  ))}
            </tr>
          </thead>
          <tbody>
            {teams.map((t) => (
              <tr key={t.team}>
                <td className="team-col"><TeamIcon key={t.team} name={t.team} />{t.team}</td>
                <td>{t.points}</td>
                <td>{t.expected_points.toFixed(1)}</td>
                <td>{signed(t.expected_goal_difference)}</td>
                <td>{t.attack.toFixed(2)}</td>
                <td>{t.defence.toFixed(2)}</td>
                {wide
                  ? t.position_odds.map((p, i) => (
                      <OddsCell key={i} p={p} zone={zoneOf(i + 1)} title={`${t.team}: ${(p * 100).toFixed(1)}% to finish ${i + 1}`} />
                    ))
                  : SUMMARY.map((c) => (
                      <OddsCell key={c.key} p={t[c.key]} zone={c.zone} title={`${t.team}: ${(t[c.key] * 100).toFixed(1)}% ${c.title.toLowerCase()}`} />
                    ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="forecast-legend">
        <span className="forecast-note">
         Chance (%) of finish, from {data.model.simulations_per_game_week.toLocaleString()} simulations.
          {' '}{week.matches_played} played, {week.matches_remaining} remaining.
        </span>
      </p>
    </div>
  )
}
