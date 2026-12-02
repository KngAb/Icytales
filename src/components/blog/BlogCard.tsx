import { CalendarDays, UserRound } from "lucide-react";
import type { BlogPost } from "../../types/blog";
import "./Blog.css";
import { Link } from "react-router-dom";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <article className="blog-card">

      {/* Blog Image */}
      <div className="blog-card-image">
        <img src={post.image} alt={post.title} />
      </div>

      {/* Blog Content */}
      <div className="blog-card-content">

        {/* Author and Date */}
        <div className="blog-card-meta">

          <span>
            <UserRound size={12} fill="#F83D8E" />
            Posted by {post.author}
          </span>

          <span>
            <CalendarDays size={12} />
            {post.date}
          </span>

        </div>

        {/* Title */}
        <h3 className="blog-card-title">
          {post.title}
        </h3>

        {/* Description */}
        <p className="blog-card-description">
          {post.description}
        </p>

        {/* Read More */}
        <Link
          to={`/blog/${post.id}`}
          className="blog-card-readmore"
        >
          Read More
        </Link>

      </div>

    </article>
  );
};

export default BlogCard;