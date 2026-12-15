"use client";

import { useState } from "react";
import axios from "axios";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const submitPost = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/posts/",
        {
          title,
          content,
        }
      );

      setMessage("✅ Post Created Successfully!");

      setTitle("");
      setContent("");
    } catch (error: any) {
      setMessage(
        "❌ Error: " +
          (error?.message || "Something went wrong")
      );
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Create Post
      </h1>

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="border p-2 w-full mb-4"
      />

      <textarea
        placeholder="Enter Content"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        rows={5}
        className="border p-2 w-full mb-4"
      />

      <button
        onClick={submitPost}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Create Post
      </button>

      <p className="mt-4">
        {message}
      </p>
    </div>
  );
}