const express = require('express')
const chalk = require('chalk').default
const path = require('path')
const { addNote, getNotes, removeNote, editNote } = require('./notes.controller')

const port = 3000
const app = express()

app.set('view engine', 'ejs')
app.set('views', 'pages')
// set() переопределяет базовые настройки
// 'view engine' шаблонизатор, который используется в express
// 'ejs' шаблонизатор, который хорошо интегрируется с express

app.use(express.static(path.resolve(__dirname, 'public')))
// use добавляет дополнительный функционал
// static добавляет статические файлы
app.use(express.urlencoded({
    extended: true
}))
app.use(express.json())
// json() позволяет отправлять на сервер данные в формате JSON

app.get('/', async (req, res) => {
    res.render('index', {
        title: 'Express App',
        notes: await getNotes(),
        created: req.query.created === '1'
        // created флаг создания заметки
    })
})
// метод render рендерит нужную страницу для пользователя

app.post('/', async (req, res) => {
    await addNote(req.body.title)
    res.redirect('/?created=1')
})

app.delete('/:id', async (req, res) => {
    removeNote(req.params.id)
    res.render('index', {
        title: 'Express App',
        notes: await getNotes(),
        created: false
    })
})

app.put('/:id', async (req, res) => {
    editNote(req.params.id, req.body.title)
    res.render('index', {
        title: 'Express App',
        notes: await getNotes(),
        created: false
    })
})


app.listen(port, () => {
    console.log(chalk.green(`Server has been started on port ${port}...`))
})