import { decode } from './note'
import { $, onResize } from './page'
import { drawSheet } from './sheet'

const sheet = $<SVGSVGElement>('#sheet')

function open() {
  const note = decode(location.hash.slice(1))
  $('#title').textContent = note ? 'Someone wrote you a note' : 'This note got torn'
  $('#torn').hidden = !!note
  $('#paper').hidden = $('#again').hidden = !note
  $('#reply').textContent = note ? 'Write back' : 'Write a note'
  return note
}

let note = open()
const play = () => {
  if (note) drawSheet(sheet, note.text, note.hand, { write: () => true })
}
play()
$('#again').addEventListener('click', play)
onResize(sheet, () => {
  if (note) drawSheet(sheet, note.text, note.hand)
})
addEventListener('hashchange', () => {
  note = open()
  play()
})
