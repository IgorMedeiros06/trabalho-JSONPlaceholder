const order = document.querySelector("#order")
const nameInput = document.querySelector("#pesquisa")

async function getPosts() {
    const cache = localStorage.getItem("posts")
    if (cache) return JSON.parse(cache)

    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!response.ok) return []

    const posts = await response.json()
    localStorage.setItem("posts", JSON.stringify(posts))
    return posts
}

async function getUser(id) {
    const cache = localStorage.getItem(`user-${id}`)
    if (cache) return JSON.parse(cache)

    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!response.ok) return

    const user = await response.json()
    localStorage.setItem(`user-${id}`, JSON.stringify(user))
    return user
}

async function filter() {
    const posts = await getPosts()

    const option = order.value
    const search = nameInput.value
    let postsFiltrados = search.trim() == "" ? posts : posts.filter(n => n.title.toLowerCase().includes(search.toLowerCase()) || n.body.toLowerCase().includes(search.toLowerCase()))

    postsFiltrados = postsFiltrados.sort((a,b) => {
        if (a.title > b.title){
            return option == "AZ" ? 1 : -1
        }
        if (a.title < b.title){
            return option == "AZ" ? -1 : 1
        }
        return 0
    })

    return postsFiltrados
}

async function render() {
    const posts = await filter()
    
    const areaPosts = document.querySelector(".posts")
    const nPubli = document.querySelector("#n-publi")

    areaPosts.innerHTML = ""
    nPubli.textContent = posts.length == 0 ? "Nenhuma publicação" : `${posts.length} ${posts.length == 1 ? "publicação" : "publicações"}`

    for (const post of posts) {
        const user = await getUser(post.userId)

        const names = user.name.split(" ")
        let iniciais = ""
        for(const name of names){
            iniciais += name[0]
        }

        areaPosts.innerHTML += `<a class="post-publicado" href="../post/index.html?id=${post.id}">
                <div class="topo-post">
                    <div class="avatar" aria-hidden="true">${iniciais}</div>

                    <div class="nome-style">
                        <span class="autor">${user.name}</span>
                    </div>
                </div>

                <h2 class="titulo">${post.title}</h2>

                <p class="corpo">${post.body}</p>
            </a>`
    }
}

nameInput.addEventListener('input', () => {
    render()
})

order.addEventListener('input', () => {
    render()
})

render()