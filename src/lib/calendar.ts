import { getOrderedCouple, WEDDING_CONFIG } from "@/config/wedding";
import type { GuestSide, WeddingEvent } from "@/types/wedding";

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function formatUtcStamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

function addOneDayIso(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
}

function compactIsoDate(isoDate: string): string {
  return isoDate.replace(/-/g, "");
}

function parse12HourTime(timeStr: string): { hours: number; minutes: number } | null {
  const match = timeStr.trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;
  return { hours, minutes };
}

function toIstUtcStamp(isoDate: string, hours: number, minutes: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  // IST is UTC+05:30 -> subtract 330 minutes for UTC Z timestamp
  const utcMs = Date.UTC(y, m - 1, d, hours, minutes) - 330 * 60 * 1000;
  return formatUtcStamp(new Date(utcMs));
}

function triggerIcsDownload(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates an RFC 5545 .ics calendar file personalized for the guest's family side:
 * - Groom's side: 25–26 Jan 2027 (Hatta) + 31 Jan 2027 11:30 AM Reception (Neemuch)
 * - Bride's side: 25–26 Jan 2027 (Hatta) + 26 Jan 2027 11:00 AM Reception (Hatta)
 */
export function generateWeddingIcsContent(guestSide: GuestSide = "groom"): string {
  const dtStamp = formatUtcStamp(new Date());
  const coupleTitle = getOrderedCouple(guestSide).ampersandTitle;

  const receptionEvent =
    guestSide === "groom"
      ? [
          "BEGIN:VEVENT",
          `UID:chirag-anshu-groom-reception-2027@anshuwedschirag.in`,
          `DTSTAMP:${dtStamp}`,
          `DTSTART:${toIstUtcStamp("2027-01-31", 11, 30)}`,
          `DTEND:${toIstUtcStamp("2027-01-31", 15, 30)}`,
          `SUMMARY:${escapeIcsText(`${coupleTitle} — Aashirwad Samaroh & Pritibhoj (Reception)`)}`,
          `LOCATION:${escapeIcsText("Jai Jinendra Resort, New Indira Nagar, Neemuch, Madhya Pradesh, India")}`,
          `DESCRIPTION:${escapeIcsText(
            `Daytime Aashirwad Samaroh & Pritibhoj Reception celebrating ${coupleTitle} on 31 January 2027 (11:30 AM onwards) at Jai Jinendra Resort, New Indira Nagar, Neemuch.`
          )}`,
          "END:VEVENT",
        ]
      : [
          "BEGIN:VEVENT",
          `UID:chirag-anshu-bride-reception-2027@anshuwedschirag.in`,
          `DTSTAMP:${dtStamp}`,
          `DTSTART:${toIstUtcStamp("2027-01-26", 11, 0)}`,
          `DTEND:${toIstUtcStamp("2027-01-26", 15, 0)}`,
          `SUMMARY:${escapeIcsText(`${coupleTitle} — Wedding Reception & Pritibhoj`)}`,
          `LOCATION:${escapeIcsText("Akash Palace Marriage Garden, Hatta, District Damoh, Madhya Pradesh, India")}`,
          `DESCRIPTION:${escapeIcsText(
            `Daytime Wedding Reception & Pritibhoj celebrating ${coupleTitle} on 26 January 2027 (11:00 AM onwards) in Hatta.`
          )}`,
          "END:VEVENT",
        ];

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chirag & Anshu//Chakravarti Vivah 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${coupleTitle} — Chakravarti Vivah 2027`,
    "BEGIN:VEVENT",
    `UID:chirag-anshu-chakravarti-vivah-2027@anshuwedschirag.in`,
    `DTSTAMP:${dtStamp}`,
    "DTSTART;VALUE=DATE:20270125",
    "DTEND;VALUE=DATE:20270127",
    `SUMMARY:${escapeIcsText(`${coupleTitle} — Chakravarti Vivah`)}`,
    `LOCATION:${escapeIcsText(WEDDING_CONFIG.locations.mainWedding.en + ", India")}`,
    `DESCRIPTION:${escapeIcsText(
      `Sacred Chakravarti Vivah celebrations of ${coupleTitle} on 25–26 January 2027 in Hatta, District Damoh, Madhya Pradesh.`
    )}`,
    "END:VEVENT",
    ...receptionEvent,
    "END:VCALENDAR",
  ];

  return `${lines.join("\r\n")}\r\n`;
}

export function downloadWeddingIcs(guestSide: GuestSide = "groom"): void {
  triggerIcsDownload(
    generateWeddingIcsContent(guestSide),
    "Chirag-Anshu-Chakravarti-Vivah-2027.ics"
  );
}

/**
 * Generates and downloads an .ics file for a single wedding event.
 * Uses exact IST timestamps ONLY when a verified startTime is configured;
 * otherwise exports an all-day event without inventing a time.
 */
export function downloadSingleEventIcs(
  event: WeddingEvent,
  guestSide: GuestSide = "groom"
): void {
  const dtStamp = formatUtcStamp(new Date());
  const coupleTitle = getOrderedCouple(guestSide).ampersandTitle;
  const parsedStart = event.startTime ? parse12HourTime(event.startTime) : null;
  const parsedEnd = event.endTime ? parse12HourTime(event.endTime) : null;

  let dtStartLine = `DTSTART;VALUE=DATE:${compactIsoDate(event.date)}`;
  let dtEndLine = `DTEND;VALUE=DATE:${addOneDayIso(event.date)}`;

  if (parsedStart) {
    dtStartLine = `DTSTART:${toIstUtcStamp(event.date, parsedStart.hours, parsedStart.minutes)}`;
    if (parsedEnd) {
      dtEndLine = `DTEND:${toIstUtcStamp(event.date, parsedEnd.hours, parsedEnd.minutes)}`;
    } else {
      // Default 1-hour calendar block for a verified departure/arrival point
      dtEndLine = `DTEND:${toIstUtcStamp(event.date, parsedStart.hours + 1, parsedStart.minutes)}`;
    }
  }

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chirag & Anshu//Chakravarti Vivah 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@anshuwedschirag.in`,
    `DTSTAMP:${dtStamp}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(`${coupleTitle} — ${event.title}`)}`,
    ...(event.venue ? [`LOCATION:${escapeIcsText(event.venue)}`] : []),
    ...(event.description ? [`DESCRIPTION:${escapeIcsText(event.description)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  triggerIcsDownload(`${lines.join("\r\n")}\r\n`, `${coupleTitle.replace(/[^a-zA-Z]+/g, "-")}-${event.id}.ics`);
}

/**
 * Google Calendar all-day quick-add link for 25–26 January 2027 (no invented start time).
 */
export function getGoogleCalendarWeddingUrl(guestSide: GuestSide = "groom"): string {
  const coupleTitle = getOrderedCouple(guestSide).ampersandTitle;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${coupleTitle} — Chakravarti Vivah`,
    dates: "20270125/20270127",
    location: `${WEDDING_CONFIG.locations.mainWedding.en}, India`,
    details: `Join us in celebrating the sacred Chakravarti Vivah of ${coupleTitle} in Hatta, District Damoh, Madhya Pradesh.`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
