export function downloadICS(event, couple) {
  const title = `${couple.couple.groomFirst} & ${couple.couple.brideFirst} — ${event.name}`;
  const description = `${event.tagline}\\nDress Code: ${event.dressCode}\\nHosted with love by the families of ${couple.couple.groomFull} & ${couple.couple.brideFull}.`;
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}-${event.startISO}@royalwedding`,
    `DTSTAMP:${event.startISO}Z`,
    `DTSTART;TZID=Asia/Karachi:${event.startISO}`,
    `DTEND;TZID=Asia/Karachi:${event.endISO}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${event.venue}, ${event.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${couple.couple.groomFirst}-${couple.couple.brideFirst}-${event.name}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(event, couple) {
  const title = encodeURIComponent(
    `${couple.couple.groomFirst} & ${couple.couple.brideFirst} — ${event.name}`
  );
  const details = encodeURIComponent(
    `${event.tagline}\nDress Code: ${event.dressCode}\nHighlights: ${event.highlights.join(', ')}`
  );
  const location = encodeURIComponent(`${event.venue}, ${event.address}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${event.startISO}/${event.endISO}&details=${details}&location=${location}&ctz=Asia/Karachi`;
}
