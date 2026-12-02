const order = document.querySelector("#order")
const nameInput = document.querySelector("#pesquisa")

async function getPost(id) {
    const cache = localStorage.getItem(`post-${id}`)
    if (cache) return JSON.parse(cache)

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    if (!response.ok) return

    const post = await response.json()
    localStorage.setItem(`post-${id}`, JSON.stringify(post))
    return post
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

async function getComments(postId) {
    const cache = localStorage.getItem(`comments-${postId}`)
    if (cache) return JSON.parse(cache)

    const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
    if (!response.ok) return []

    const comments = await response.json()
    localStorage.setItem(`comments-${postId}`, JSON.stringify(comments))
    return comments
}

function getId(){
    const URL = window.location.search
    const searchParams = new URLSearchParams(URL)
    return searchParams.get("id")
}

async function filter(postId) {
    const comments = await getComments(postId)

    const option = order.value
    const search = nameInput.value
    let commentsFiltrados = search.trim() == "" ? comments : comments.filter(n => n.name.toLowerCase().includes(search.toLowerCase()) || n.body.toLowerCase().includes(search.toLowerCase()))

    commentsFiltrados = commentsFiltrados.sort((a,b) => {
        if (a.name > b.name){
            return option == "AZ" ? 1 : -1
        }
        if (a.name < b.name){
            return option == "AZ" ? -1 : 1
        }
        return 0
    })

    return commentsFiltrados
}

async function render() {
    const id = getId()

    const post = await getPost(id)
    if (!id || !post) {
        window.location.href = "/list-post/index-posts.html"
        return 
    }

    const user = await getUser(post.userId)
    const comments = await filter(id)
    
    const names = user.name.split(" ")
    let iniciais = ""
    for (const name of names) {
            iniciais += name[0]
    }

    const userLoad = document.querySelector(".topo-post")
    userLoad.innerHTML = `<a class="autor-link" href="/tela-user/index-user.html?id=${user.id}" aria-label="Abrir perfil de Leanne Graham">
                    <span class="avatar-autor" aria-hidden="true">${iniciais}</span>
                    <span class="identidade-autor">
                        <span class="nome-autor">${user.name}</span>
                        <span class="username-autor">@${user.username}</span>
                    </span>
                </a>`

    const postLoad = document.querySelector(".conteudo-post")
    postLoad.innerHTML = `<h1 id="titulo-post">${post.title}</h1>
                <p>${post.body}</p>`

    const nComments = document.querySelector("#n-comentarios")
    nComments.textContent = `${comments.length} comentários`

    const listComments = document.querySelector(".lista-comentarios")
    listComments.innerHTML = ""
    for (const comment of comments) {
        listComments.innerHTML += `<article class="comentario" data-id="1">
                        <header class="topo-comentario">
                            <div class="identificacao-comentario">
                                <svg class="icone-pessoa" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M4 21a8 8 0 0 1 16 0" />
                                </svg>
                                <span class="email-comentario">${comment.email}</span>
                            </div>
                        </header>
                        <h3 class="titulo-comentario">${comment.name}</h3>
                        <p class="texto-comentario">${comment.body}</p>
                    </article>`
    }
}

order.addEventListener("change", () => {
    render()
})

nameInput.addEventListener("input", () => {
    render()
})

render()