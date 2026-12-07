import test from 'node:test';
import assert from 'node:assert/strict';
import { availableDates, calendarFile, escapeHtml, followUp, isAvailable, itinerary } from '../src/workflows.ts';
const booking = { id: 'demo-1', name: 'Alex', email: 'alex@example.com', date: '2027-01-02', time: '11:30', spaces: ['Living spaces', 'Courtyard & pool'], style: 'Architecture & design' };
test('availability starts tomorrow in Mallorca and crosses year boundaries', () => {
 const days = availableDates(new Date('2026-12-31T23:30:00Z'));
 assert.equal(days[0], '2027-01-02'); assert.equal(days.at(-1), '2027-01-08'); assert.equal(new Set(days).size, 7);
});
test('availability handles leap days', () => { assert.equal(availableDates(new Date('2028-02-28T12:00:00Z'))[0], '2028-02-29'); });
test('reserved slots reject other visitors but permit editing the same booking', () => {
 assert.equal(isAvailable([booking], booking.date, booking.time), false);
 assert.equal(isAvailable([booking], booking.date, booking.time, booking.id), true);
 assert.equal(isAvailable([booking], booking.date, '14:00'), true);
 assert.equal(isAvailable([], booking.date, booking.time), true);
});
test('all supported interest counts yield a 45 minute itinerary', () => {
 for (const spaces of [['Living spaces'], booking.spaces, [...booking.spaces, 'Materials & details']]) {
  const total = itinerary(spaces, 'Architecture & design').reduce((sum,line) => sum + Number(line.match(/(\d+) min/)[1]),0);
  assert.equal(total,45);
 }
});
test('follow-up preserves booking details and distinguishes tone', () => {
 const draft = followUp(booking,'Warm'); assert.match(draft,/Hello Alex/); assert.match(draft,/11:30/); assert.match(draft,/courtyard & pool/); assert.match(draft,/no email has been sent/);
 assert.match(followUp(booking,'Formal'),/Dear Alex/);
});
test('calendar file declares Mallorca time and demo status', () => {
 const file = calendarFile(booking); assert.match(file,/DTSTART;TZID=Europe\/Madrid:20270102T113000/); assert.match(file,/DURATION:PT45M/); assert.match(file,/SUMMARY:DEMO/); assert.match(file,/DTSTAMP:\d{8}T\d{6}Z/); assert.match(file,/Living spaces\\, Courtyard/); assert.ok(file.includes('\r\n'));
});
test('brochure input is escaped rather than interpreted as markup', () => {
 assert.equal(escapeHtml('<script>"x" & \'y\'</script>'),'&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;');
});
