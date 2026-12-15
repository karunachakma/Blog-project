"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function EditPost() {
  const params = useParams();
  const id = params.id as string;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://127.0.0.1:8000/api/posts/${id}/`)
      .then((response) => {
        setTitle(response.data.title);
        setContent(response.data.content);
      });
  }, [id]);

  const updatePost = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/posts/${id}/`,
        {
          title,
          content,
        }
      );

      alert("✅ Update Success");
    } catch (err: any) {
      console.error(err);
      alert("❌ " + err.message);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Edit Post
      </h1>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full mb-4"
      />

      <textarea
        rows={5}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border p-2 w-full mb-4"
      />

      <button
        onClick={updatePost}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Update Post
      </button>
    </div>
  );
}