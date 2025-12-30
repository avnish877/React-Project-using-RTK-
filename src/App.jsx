import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, removePost } from "./redux/postsSlice";
import PostCard from "./components/PostCard";
import Pagination from "./components/Pagination";

const POSTS_PER_PAGE = 6;

const App = () => {
  const dispatch = useDispatch();
  const { allPosts, loading } = useSelector(state => state.posts);

  const [currentPage, setCurrentPage] = useState(1);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    dispatch(fetchPosts());

    setTimeout(() => {
      setShowLoader(false);
    }, 5000);
  }, [dispatch]);

  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = allPosts.slice(start, start + POSTS_PER_PAGE);
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);

  if (loading || showLoader) {
    return (
      <div className="h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {currentPosts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onRemove={(id) => dispatch(removePost(id))}
          />
        ))}
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default App;
