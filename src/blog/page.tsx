import { useEffect, useState } from "react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

interface Post {
  id: number;
  authorName: string;
  title: string;
  content: string;
  authorId: number;
  createdAt: string;
}

export const Blog = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError("");
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const response = await fetch(`${apiUrl}/api/post`);
        const result = await response.json();
        const data: Post[] = result.data;
        const message: string = result.message;
        setMessage(message);
        setPosts(data);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Error fetching posts";
        console.error("Error fetching posts:", error);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);
  return loading ? (
    <div>
      <Header />
      <p>Loading...</p>
      <Footer />
    </div>
  ) : (
    <div>
      <Header />
      <div>
        {message && <p>{message}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {posts.map((post) => {
          return (
            <div key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.content}</p>
              <p>Author: {post.authorName}</p>
            </div>
          );
        })}
      </div>
      <Footer />
    </div>
  );
};
