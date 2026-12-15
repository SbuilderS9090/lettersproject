import { useEffect } from "react";
import PostCard from "./PostCard";
import { FeedIcon } from "./Icons";

function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);
  return (
    <section className="feed">
      <h2 className="feed-title">
        <FeedIcon size={16} />
        <span>Bảng tin ({posts.length} bài viết)</span>
      </h2>
      {posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} />)}
    </section>
  );
}
export default NewsFeed;
