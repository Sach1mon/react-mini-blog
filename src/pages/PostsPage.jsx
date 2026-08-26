import { useState } from "react"
import PostCard from "../components/PostCard"

export default function PostsPage({ posts }) {
    const [keyword, setKeyword] = useState('')
    const normalizedKeyword = keyword.trim().toLowerCase()
    const filteredPosts = posts.filter((post) => {
        const title = post.title.toLowerCase()
        const content = post.content.toLowerCase()

        return title.includes(normalizedKeyword)
            || content.includes(normalizedKeyword)
    })

    return (
        <>
            <h1>Posts Page Content</h1>
            <label htmlFor="keyword"></label>
            <input type="text"
                id="keyword"
                value={keyword}
                onChange={(event) => {
                    setKeyword(event.target.value)
                }}
            />
            {filteredPosts.length === 0
                ? (<p>No posts found</p>)
                : (filteredPosts.map((post) =>
                    <PostCard
                        key={post.id}
                        id={post.id}
                        title={post.title}
                        excerpt={post.excerpt}
                        author={post.author}
                    />
                ))
            }
        </>
    )
}