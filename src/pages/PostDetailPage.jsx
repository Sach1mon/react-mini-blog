import { Link, useNavigate, useParams } from "react-router-dom"
import { useState } from "react"

export default function PostDetailPage({posts, onDelete}) {
    const { postId } = useParams()
    const post = posts.find((item) => item.id === postId)
    const [likes, setLikes] = useState(0)
    const navigate = useNavigate()

    return (
        <>
            <h1>{post?.title}</h1>
            <p>Written by {post?.author}</p>
            <p>{post?.content}</p>
            <button type="button" onClick={() => setLikes((currentLikes) => currentLikes + 1)}>Like {likes}</button>
            <button type="button" onClick={() => {
                onDelete(post?.id)
                navigate('/posts')
                
            }}>Delete</button>
            <Link to={`/posts/${post?.id}/edit`}>Edit</Link>
            {" | "}
            <Link to="/posts">Go back</Link>
        </>
    )
}