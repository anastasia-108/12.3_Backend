const fs = require('fs/promises')
const path = require('path')
const chalk = require('chalk').default

const notesPath = path.join(__dirname, 'db.json')

async function getNotes() {
    const notes = await fs.readFile(notesPath, {encoding: 'utf-8'})
    return Array.isArray(JSON.parse(notes)) ? JSON.parse(notes) : []
}

async function addNote(title) {
    const notes = await getNotes()
    const note = {
        title,
        id: Date.now().toString()
    }

    notes.push(note)

    await saveNotes(notes)
    console.log(chalk.bgGreen('Note was added!'))
}

async function saveNotes(notes) {
    await fs.writeFile(notesPath, JSON.stringify(notes))
}

async function printNotes() {
    const notes = await getNotes()

    console.log(chalk.bgBlue('Here is the list of notes'))

    notes.forEach(note => {
        console.log(chalk.blue(note.id, note.title))
    })
}

async function removeNote(id) {
    let notes = await getNotes()
    const indexNoteToRemove = notes.findIndex(note => note.id === id)

    if (indexNoteToRemove !== -1) {
        notes.splice(indexNoteToRemove, 1);
    }

    await saveNotes(notes)
    console.log(chalk.bgRed(`Note with id='${id}' has been removed`))
}

async function editNote(id, title) {
    let notes = await getNotes()
    const note = notes.find(note => note.id === id)

    if (!note) {
        console.log(chalk.bgRed(`Note not found`))
    }

    note.title = title

    await saveNotes(notes)
    console.log(chalk.bgGreen(`Note updated`))
}

module.exports = {
    addNote, getNotes, removeNote, editNote
}