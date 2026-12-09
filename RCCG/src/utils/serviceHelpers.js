import { services } from '../data/services.js'
import { useEffect, useState } from 'react'
import { church } from '../data/church.js'

/* ---------- Next-service countdown helpers ---------- */
export const WAT_OFFSET_MS = 60 * 60 * 1000
export const DAY_MS = 24 * 60 * 60 * 1000

export function getNextService(nowMs) {
  const wat = new Date(nowMs + WAT_OFFSET_MS)
  const todayStart = Date.UTC(wat.getUTCFullYear(), wat.getUTCMonth(), wat.getUTCDate())
  const today = wat.getUTCDay()

  let live = null
  let upcoming = null

  for (const service of services) {
    const daysAhead = (service.dayIndex - today + 7) % 7
    let start = todayStart + daysAhead * DAY_MS + (service.hour * 60 + service.minute) * 60000 - WAT_OFFSET_MS
    const end = start + service.durationMin * 60000

    if (nowMs >= end) start += 7 * DAY_MS

    if (nowMs >= start) {
      live = { service, start }
    } else if (!upcoming || start < upcoming.start) {
      upcoming = { service, start }
    }
  }

  return live ? { ...live, live: true } : { ...upcoming, live: false }
}

export const formatWat = (ms, options) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Lagos', ...options }).format(new Date(ms))

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return now
}

// Downloads a calendar file (.ics) that repeats weekly, with a reminder one hour before.
export const icsDate = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export function downloadServiceCalendar(service, startMs) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Redeem Lion of Judah//Services//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:service-${service.dayIndex}-${service.hour}${service.minute}@redeem-lion-of-judah`,
    `DTSTAMP:${icsDate(Date.now())}`,
    `DTSTART:${icsDate(startMs)}`,
    `DTEND:${icsDate(startMs + service.durationMin * 60000)}`,
    'RRULE:FREQ=WEEKLY',
    `SUMMARY:${church.shortName} - ${service.title}`,
    `LOCATION:${church.address.replace(/,/g, '\\,')}`,
    'DESCRIPTION:Join us for worship\\, the Word and fellowship.',
    'BEGIN:VALARM',
    'TRIGGER:-PT1H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Service starts in one hour',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${service.title.replace(/\s+/g, '-').toLowerCase()}.ics`
  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}


