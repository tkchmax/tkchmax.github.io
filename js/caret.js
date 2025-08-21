/**
 * Get DOM element by ID
 * @param {string} elid - Element ID
 * @returns {HTMLElement|null}
 */
function getById(elid) {
  return document.getElementById(elid);
}

let cursor;

// Initialize cursor position on window load
window.onload = initializeCursor;

function initializeCursor() {
  cursor = getById("cursor");
  if (cursor) cursor.style.left = "0px";
}

/**
 * Remove newlines from text
 * @param {string} txt
 * @returns {string}
 */
function removeNewlines(txt) {
  return txt.replace(/\n/g, "");
}

/**
 * Update terminal display as user types
 * @param {HTMLInputElement} inputElem
 * @param {Event} e
 */
function updateTerminalText(inputElem, e) {
  e = e || window.event;
  const typerElem = getById("typer");
  if (!window.pw && typerElem) {
    typerElem.innerHTML = removeNewlines(inputElem.value);
  }
}

/**
 * Move the cursor left/right with arrow keys
 * @param {number} count - Number of characters in input
 * @param {Event} e
 */
function moveCursor(count, e) {
  e = e || window.event;
  if (!cursor) return;
  const keycode = e.keyCode || e.which;
  let left = parseInt(cursor.style.left, 10) || 0;
  if (keycode === 37 && left >= -(count - 1) * 10) {
    cursor.style.left = left - 10 + "px";
  } else if (keycode === 39 && left + 10 <= 0) {
    cursor.style.left = left + 10 + "px";
  }
}

/**
 * Simple alert wrapper for logging
 * @param {string} txt
 */
function logAlert(txt) {
  console.log(txt);
}
