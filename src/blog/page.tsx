// Import React hooks for state management and side effects
import { useEffect, useState } from "react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

// Define the structure of a blog post object
interface Post {
  id: number;
  authorName: string;
  title: string;
  content: string;
  authorId: number;
  createdAt: string;
}

// Blog component - displays a list of blog posts fetched from the API
export const Blog = () => {
  // State management for posts, messages, errors, and loading status
  const [posts, setPosts] = useState<Post[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch blog posts when component mounts
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError("");
      try {
        // Fetch posts from API - use environment variable for API URL or fallback to localhost
        const apiUrl = import.meta.env.VITE_API_URL || "http://;
        const response = await fetch(`${apiUrl}/api/post`);
        const result = await response.json();
        console.log("API Response:", result);
        const data: Post[] = result.data;
        const message: string = result.message;
        // Update state with fetched posts and success message
        setMessage(message);
        setPosts(data);
      } catch (error) {
        // Handle errors during fetch
        const errorMessage = error instanceof Error ? error.message : "Error fetching posts";
        console.error("Error fetching posts:", error);
        setError(errorMessage);
      } finally {
        // Set loading to false regardless of success or failure
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // Show loading state or the blog posts
  return loading ? (
    // Loading UI
    <div>
      <Header />
      <p>Loading...</p>
      <Footer />
    </div>
  ) : (
    // Main content UI
    <div>
      <Header />
      <div>
        {/* Display success message if available */}
        {message && <p>{message}</p>}
        {/* Display error message if one occurred */}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {/* Render each blog post */}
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
