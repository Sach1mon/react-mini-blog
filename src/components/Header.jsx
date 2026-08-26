import { Link } from "react-router-dom"

export default function Header() {
    return (
        <>
            <header>
                <strong>React Mini Blog</strong>
                <nav>
                    <Link to="/">Home</Link>
                    {" | "}
                    <Link to="/about">About</Link>
                    {" | "}
                    <Link to="/posts">Posts</Link>
                    {" | "}
                    <Link to="/posts/new">New Post</Link>
                </nav>
            </header>
        </>
    )
}