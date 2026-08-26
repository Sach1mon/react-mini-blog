import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"

export default function EditPostPage({ posts, onUpdate }) {
    const { postId } = useParams()
    const post = posts.find((item) => item.id === postId)
    const navigate = useNavigate()
    const [title, setTitle] = useState(post?.title ?? '')
    const [content, setContent] = useState(post?.content ?? '')

    function handleSubmit(event) {
        event.preventDefault()

        const trimmedTitle = title.trim()
        const trimmedContent = content.trim()

        onUpdate(post.id, {
            title: trimmedTitle,
            content: trimmedContent
        })
        navigate(`/posts/${postId}`)
    }

    return (
        <>
            <main>
                <h1>Edit Post</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">Title: </label>
                    <input value={title} id="title" type="text"
                        onChange={(event) => { setTitle(event.target.value) }} />
                    <br />
                    <label htmlFor="content">Content:</label>
                    <textarea value={content} name="content" id="content"
                        onChange={(event) => setContent(event.target.value)}></textarea>

                    <button type="submit">Save Post</button>
                </form>
            </main>
        </>
    )
}