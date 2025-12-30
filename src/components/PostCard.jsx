import React from "react";
import { X } from "lucide-react";

const PostCard = ({ post, onRemove }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 relative">
      
      <button
        onClick={() => onRemove(post.id)}
        className="absolute top-3 right-3 text-red-400 hover:text-red-600"
      >
        ✕
      </button>

      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
        {post.title}
      </h3>

      <p className="text-sm text-gray-500 mb-3 line-clamp-2">
        {post.body}
      </p>

      <p className="text-xs text-gray-400 mb-3">
        Mon, 21 Dec 2020 14:57 GMT
      </p>

      <img
        src={`https://picsum.photos/400/250?random=${post.id}`}
        alt="post"
        className="rounded-lg w-full h-36 object-cover"
      />
    </div>
  );
};

export default PostCard;
