const server = http.createServer(async (req, res) => {
    if(req.method === 'GET') {
        const content = await fs.readFile(path.join(basePath, 'index.html'))
        res.writeHead(200, {
            'Content-Type': 'text/html'
        })
        res.end(content)
    } else if(req.method === 'POST') {
        const body = []
        res.writeHead(200, {
            'Content-Type': 'text/plain; charset=utf-8'
        })

        req.on('data', data => {
            body.push(Buffer.from(data))
        })
        // req — информация, получаемая с фронтенда
        // on — метод, с помощью которого можно добавить событие
        // событие 'data' порционно получает информацию (buffer)
        // push добавляет в body порционно buffer

        req.on('end', () => {
            const title = body.toString().split('=')[1].replaceAll('+', ' ')
            addNote(title)
            res.end(`Title = ${title}`)
        })
        // событие 'end' вызывается, когда все данные пришли
        // split разделяет по символу

    }
})