import { upcomingProgrammes } from '../data/programmes.js'

export const WAT_OFFSET_MS = 60 * 60 * 1000
export const DAY_MS = 24 * 60 * 60 * 1000

export function getLiveEmbedUrl(liveStream) {
  if (/^UC[\w-]{22}$/.test(liveStream.youtubeChannelId)) {
    return `https://www.youtube.com/embed/live_stream?channel=${liveStream.youtubeChannelId}&rel=0&modestbranding=1`
  }
  if (/^[\w-]{11}$/.test(liveStream.youtubeVideoId)) {
    return `https://www.youtube.com/embed/${liveStream.youtubeVideoId}?rel=0&modestbranding=1`
  }
  if (/^https:\/\/(www\.|web\.|m\.)?facebook\.com\//.test(liveStream.facebookVideoUrl)) {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(liveStream.facebookVideoUrl)}&show_text=false`
  }
  return ''
}

export const watDateString = (nowMs) => new Date(nowMs + WAT_OFFSET_MS).toISOString().slice(0, 10)
export const isoDayNumber = (iso) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / DAY_MS)

export function getVisibleProgrammes(nowMs) {
  const today = watDateString(nowMs)
  return upcomingProgrammes
    .filter((programme) => (programme.endDate || programme.startDate) >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
}

export function getPastProgrammes(nowMs) {
  const today = watDateString(nowMs)
  return upcomingProgrammes
    .filter((programme) => (programme.endDate || programme.startDate) < today)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getProgrammeStatus(programme, nowMs) {
  if (!programme.startDate) return { key: 'none', label: '' }

  const today = watDateString(nowMs)
  const end = programme.endDate || programme.startDate

  if (programme.startDate === today) return { key: 'today', label: 'TODAY' }
  if (programme.startDate < today && end >= today) return { key: 'live', label: 'HAPPENING NOW' }

  const untilStart = isoDayNumber(programme.startDate) - isoDayNumber(today)
  if (untilStart === 1) return { key: 'soon', label: 'STARTS TOMORROW' }
  if (untilStart > 1 && untilStart <= 21) return { key: 'soon', label: `IN ${untilStart} DAYS` }
  return { key: 'later', label: '' }
}
