"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  content: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/posts/"
      );

      setPosts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const deletePost = async (id: number) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/posts/${id}/`
      );

      fetchPosts();
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-5">
        Blog Posts
      </h1>

      <a
        href="/create"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Create New Post
      </a>

      <div className="mt-5">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border rounded p-4 mb-4"
          >
            <h2 className="text-2xl font-bold">
              {post.title}
            </h2>

            <p>{post.content}</p>

            <div className="mt-3 flex gap-2">
              <a
                href={`/edit/${post.id}`}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Edit
              </a>

              <button
                onClick={() => deletePost(post.id)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}