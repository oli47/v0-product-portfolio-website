"use client";

import { Analytics as VercelAnalytics, type BeforeSendEvent } from "@vercel/analytics/next";

const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|python|curl|wget/i;

// Each CV sent with an application links here with ?v=<code>, issued by FindJob for that posting.
// The code is kept for the visit and folded into the recorded path (/r/<code>/projects/...), which
// is how FindJob later tells which application opened the portfolio and what was read.
const CODE_PARAM = "v";
const CODE_PATTERN = /^[a-z2-9]{4}$/;
const CODE_KEY = "cv-code";
// Opening the site once with ?me=1 marks this browser as Olaf's own, so his visits stop counting.
const OWNER_PARAM = "me";
const OWNER_KEY = "analytics-owner";

function isBot() {
  return navigator.webdriver || BOT_UA.test(navigator.userAgent);
}

function read(storage: () => Storage, key: string) {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
}

function write(storage: () => Storage, key: string, value: string) {
  try {
    storage().setItem(key, value);
  } catch {
    // Private mode or blocked storage: the visit is simply not attributed.
  }
}

// Takes the code and the owner flag off the address bar so the visitor sees a plain URL. The
// router's own history state is kept, otherwise back/forward would lose it.
function takeParams() {
  const url = new URL(window.location.href);
  const code = url.searchParams.get(CODE_PARAM);
  const owner = url.searchParams.get(OWNER_PARAM);
  if (code && CODE_PATTERN.test(code)) write(() => sessionStorage, CODE_KEY, code);
  if (owner === "1") write(() => localStorage, OWNER_KEY, "1");
  if (code !== null || owner !== null) {
    url.searchParams.delete(CODE_PARAM);
    url.searchParams.delete(OWNER_PARAM);
    window.history.replaceState(window.history.state, "", url.toString());
  }
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  if (isBot()) return null;
  takeParams();
  if (read(() => localStorage, OWNER_KEY) === "1") return null;

  const url = new URL(event.url);
  // The first pageview can be reported before the address bar was cleaned, so the event's own URL
  // is read too.
  const fromEvent = url.searchParams.get(CODE_PARAM);
  const code = fromEvent && CODE_PATTERN.test(fromEvent) ? fromEvent : read(() => sessionStorage, CODE_KEY);
  url.searchParams.delete(CODE_PARAM);
  url.searchParams.delete(OWNER_PARAM);
  if (code) url.pathname = `/r/${code}${url.pathname === "/" ? "" : url.pathname}`;
  return { ...event, url: url.toString() };
}

export function Analytics() {
  return <VercelAnalytics beforeSend={beforeSend} />;
}
