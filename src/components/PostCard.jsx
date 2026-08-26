import { Link } from "react-router-dom"

export default function PostCard({ id, title, excerpt, author }) {
    return (
        <>
            <article>
                <h2>
                    <Link to={`/posts/${id}`}> {title} </Link>
                </h2>
                <p>{excerpt}</p>
                <p>Written by {author}</p>
            </article>
        </>
    )
}