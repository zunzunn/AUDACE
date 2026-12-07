export type Viewing = { id: string; name: string; email: string; date: string; time: string; spaces: string[]; style: string };
export const times = ['10:00', '11:30', '14:00', '16:30'];
export const interests = ['Living spaces', 'Courtyard & pool', 'Materials & details'];
export function availableDates(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = (key: string) => parts.find(p => p.type === key)!.value;
  const base = new Date(`${part('year')}-${part('month')}-${part('day')}T12:00:00Z`);
  return Array.from({ length: 7 }, (_, index) => { const d = new Date(base); d.setUTCDate(d.getUTCDate() + index + 1); return d.toISOString().slice(0, 10); });
}
export function prettyDate(date: string) { return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)); }
export function isAvailable(viewings: Viewing[], date: string, time: string, editing?: string) { return !viewings.some(v => v.id !== editing && v.date === date && v.time === time); }
export function itinerary(spaces: string[], style: string) {
  return ['Welcome & introduction · 5 min', ...spaces.map(s => `${s} · ${Math.floor(30 / Math.max(spaces.length, 1))} min`), `${style === 'Architecture & design' ? 'Design questions' : style === 'A relaxed introduction' ? 'A conversation on the terrace' : 'Practical questions & next steps'} · 10 min`];
}
export function followUp(v: Viewing, tone: string) { return `Subject: Your private introduction to Casa Oliva

${tone === 'Warm' ? 'Hello' : 'Dear'} ${v.name},

Thank you for your interest in Casa Oliva. Your demo viewing is planned for ${prettyDate(v.date)} at ${v.time} (Mallorca local time).

We have tailored your visit around ${v.spaces.join(', ').toLowerCase()}, with time for ${v.style.toLowerCase()}.

${tone === 'Warm' ? 'We look forward to showing you the details that make this home special.' : 'Please let us know if there are any additional details you would like us to prepare.'}

Kind regards,
The Serein Estates team

Demo draft — no appointment has been booked and no email has been sent.`; }
const icsEscape = (value: string) => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
export function calendarFile(v: Viewing) {
 const start = v.date.replaceAll('-', '') + 'T' + v.time.replace(':', '') + '00';
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Audace//Viewing Demo//EN','BEGIN:VEVENT',`UID:${v.id}@audace.demo`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,`DTSTART;TZID=Europe/Madrid:${start}`,'DURATION:PT45M','SUMMARY:DEMO - Casa Oliva viewing',`DESCRIPTION:${icsEscape('Simulated appointment only. No real booking. Interests: ' + v.spaces.join(', '))}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
}
export function escapeHtml(value: string) { return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!)); }
export function downloadFile(content: BlobPart, filename: string, type: string) { const url = URL.createObjectURL(new Blob([content], { type })); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
