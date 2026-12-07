const events = [
  {
    readback: 'Match', receipt: 'Valid', version: 'v1',
    note: 'The file, pointer and receipt agree. Version 1 is available for review.'
  },
  {
    readback: 'Mismatch', receipt: 'Missing or invalid', version: 'v1',
    note: 'The second draft remains ineligible. Version 1 stays available.'
  },
  {
    readback: 'Match', receipt: 'Valid', version: 'v2',
    note: 'The corrected draft passes the checks. Version 2 is eligible and version 1 remains in history.'
  }
];

const buttons = document.querySelectorAll('[data-event]');
const fields = {
  readback: document.getElementById('readback'),
  receipt: document.getElementById('receipt'),
  version: document.getElementById('version'),
  note: document.getElementById('event-note')
};

for (const button of buttons) {
  button.addEventListener('click', () => {
    const event = events[Number(button.dataset.event)];
    for (const [name, field] of Object.entries(fields)) {
      field.textContent = event[name];
    }
    for (const candidate of buttons) {
      candidate.setAttribute('aria-pressed', String(candidate === button));
    }
  });
}
