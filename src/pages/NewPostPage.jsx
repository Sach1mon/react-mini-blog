import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function NewPostPage({onCreate}) {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    function handleSubmit(event) {
        event.preventDefault()
        const trimmedTitle = title.trim()
        const trimmedContent = content.trim()

    if (!trimmedTitle || !trimmedContent) {
        return setError('Invalid Title / Content format!')        
    }

        const newPost = onCreate({
            title: trimmedTitle,
            content: trimmedContent
        })

        navigate(`/posts/${newPost.id}`)
    }

    return (
        <>
            <h1>New Post</h1>
            <form onSubmit={handleSubmit}>
                {error && <p style={{color: 'red', fontSize: '30px'}}>{error}</p>}
                <label htmlFor="title">Title: </label>
                <input 
                    type="text" 
                    value={title}
                    onChange={(event) => {
                        setTitle(event.target.value)
                        setError('')
                    }} 
                />
                <br />
                <label htmlFor="content">Content: </label>
                <textarea 
                    name="content" 
                    id="content"
                    value={content}
                    onChange={(event) => {
                        setContent(event.target.value)
                        setError('')
                    }}    
                ></textarea>
                <br />
                <button type="submit">Submit post</button>
            </form>

            <section>
                <h2>Preview</h2>
                <h3>{title || 'Untitled Post'}</h3>
                <p>{content || 'Untitled Content'}</p>
            </section>
        </>
    )
}