import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import PostsPage from "./pages/PostsPage";
import PostDetailPage from "./pages/PostDetailPage";
import NewPostPage from "./pages/NewPostPage";
import { initialPosts } from "./data/posts";
import EditPostPage from "./pages/EditPostPage";

const STORAGE_KEY = 'react-mini-blog-posts'
function isPostArray(value) {
    return (
        Array.isArray(value) &&
        value.every(
            (post) =>
                post !== null &&
                typeof post === 'object' &&
                typeof post.id === 'string' &&
                typeof post.title === 'string' &&
                typeof post.excerpt === 'string'
        )
    )
}

function loadInitialPosts() {
    const savedPosts = localStorage.getItem(STORAGE_KEY)

    if (!savedPosts) {
        return initialPosts
    }

    try {
        const parsedPost = JSON.parse(savedPosts)
        return isPostArray(parsedPost) ? parsedPost : initialPosts
    } catch (error) {
        throw new Error(error)
    }
}

export default function App() {
    const [posts, setPosts] = useState(loadInitialPosts)

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    }, [posts])

    function createPost(postInput) {
        const newPost = {
            id: String(Date.now()),
            title: postInput.title,
            excerpt: postInput.content.slice(0, 80),
            content: postInput.content,
            author: "student"
        }

        setPosts((currentPosts) => [newPost, ...currentPosts])
        return newPost
    }

    function deletePost(id) {
        setPosts((currentPosts) => {
            return currentPosts.filter((post) => post.id !== id)
        })
    }

    function updatePost(id, postInput) {
        setPosts((currentPost) =>
            currentPost.map((post) =>
                post.id === id
                    ? {
                        ...post,
                        title: postInput.title,
                        excerpt: postInput.content.slice(0, 80),
                        content: postInput.content
                    }
                    : post
            ))
    }

    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<HomePage></HomePage>}></Route>
                    <Route path="/about" element={<AboutPage></AboutPage>}></Route>
                    <Route path="/posts/new" element={<NewPostPage onCreate={createPost}></NewPostPage>}></Route>
                    <Route path="/posts" element={<PostsPage posts={posts}></PostsPage>}></Route>
                    <Route path="/posts/:postId" element={<PostDetailPage posts={posts} onDelete={deletePost}></PostDetailPage>}></Route>
                    <Route path="/posts/:postId/edit" element={<EditPostPage posts={posts} onUpdate={updatePost}></EditPostPage>}></Route>
                </Routes>
                <Footer />
            </BrowserRouter>
        </>
    )
}