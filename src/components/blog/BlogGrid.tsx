import { mockBlogs } from "../../data/mockBlogs";
import type { BlogCategory } from "../../types/blog";

import BlogCard from "./BlogCard";

import "./Blog.css";

interface BlogGridProps {
  selectedCategory: BlogCategory;
}

const BlogGrid = ({ selectedCategory }: BlogGridProps) => {

  const filteredBlogs =
    selectedCategory === "All"
      ? mockBlogs
      : mockBlogs.filter(
          (blog) => blog.category === selectedCategory
        );

  return (
    <div className="blog-grid">

      {filteredBlogs.length > 0 ? (
        filteredBlogs.map((blog) => (
          <BlogCard key={blog.id} post={blog} />
        ))
      ) : (
        <p className="no-blogs">
          No articles found in this category.
        </p>
      )}

    </div>
  );
};

export default BlogGrid;