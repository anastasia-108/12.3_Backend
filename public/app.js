// в папке public содержатся фавиконки, css, клиентские скрипты
// классический вариант подключения папки — обозначение папки как static
document.addEventListener("click", (event) => {
    const type = event.target.dataset.type
    const id = event.target.dataset.id
    const li = event.target.closest('li')
    //closest('li') — ближайший объект с <li>

    if ( type === "remove") {
        remove(id).then(() => {
        li.remove()
        })
    }

    if (type === "edit") {
        const title = li.querySelector('span').textContent
        const newTitle = prompt('Edit note:', title)
        if (newTitle) {
            edit(id, newTitle).then(() => {
                li.querySelector('span').innerText = newTitle
            })
        }
    }
})

async function remove(id) {
    await fetch(`/${id}`, { method: "DELETE" })
}

async function edit(id, title) {
    await fetch(`/${id}`, { 
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title })
    })
}
