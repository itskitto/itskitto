// The one place that decides whether the room may move.
//
// The answer is data-motion on <html>, "on" or "off". RoomLayout.astro sets it before the page
// is drawn, and this file keeps it up to date. CSS reads the attribute, scripts call canMove().

import { isTransitionBeforeSwapEvent } from 'astro:transitions/client'

const SAVED_AS = 'room-motion' // RoomLayout.astro reads the same name.

const html = document.documentElement
const deviceWantsLess = matchMedia('(prefers-reduced-motion: reduce)')

export function canMove() {
  return html.dataset.motion === 'on'
}

/** The visitor chose. Remember it, even if their device says something else. */
export function chooseMotion(motion: 'on' | 'off') {
  try {
    localStorage.setItem(SAVED_AS, motion)
  } catch {
    // Storage can be blocked. The choice still lasts until the next reload.
  }
  setMotion(motion)
}

function setMotion(motion: 'on' | 'off') {
  html.dataset.motion = motion
  // Anything a script is moving can listen for this and stop.
  document.dispatchEvent(new Event('motionchange'))
}

function hasChosen() {
  try {
    return localStorage.getItem(SAVED_AS) !== null
  } catch {
    return false
  }
}

// Follow the device setting while the page is open, until the visitor chooses.
deviceWantsLess.addEventListener('change', () => {
  if (!hasChosen()) setMotion(deviceWantsLess.matches ? 'off' : 'on')
})

// Astro replaces the attributes on <html> when the page changes, so hand this one over.
document.addEventListener('astro:before-swap', (event) => {
  if (isTransitionBeforeSwapEvent(event) && html.dataset.motion) {
    event.newDocument.documentElement.dataset.motion = html.dataset.motion
  }
})
