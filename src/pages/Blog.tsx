import PageHeader from "../components/common/PageHeader";
import type { BlogCategory } from "../types/blog";
import BlogGrid from "../components/blog/BlogGrid";
import BlogPagination from "../components/blog/BlogPagination";
import BlogCategories from "../components/blog/BlogCategories";
import { useState } from "react";

import "../components/blog/Blog.css"

const Blog = () => {
     const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");

  return (
    <main className="blog-page">

      <PageHeader
        title="Blog"
        currentPage="Blog"
      />

      <div className="blog-container">

        <BlogCategories selectedCategory={selectedCategory}  onCategoryChange={setSelectedCategory} />
       

        <BlogGrid selectedCategory={selectedCategory} />

        <BlogPagination />

      </div>

    </main>
  );
};

export default Blog;