import "./Blog.css";
import type { BlogCategory } from "../../types/blog";



interface BlogCategoriesProps {
  selectedCategory: BlogCategory;
  onCategoryChange: (category: BlogCategory) => void;
}

const categories: BlogCategory[] = [
  "All",
  "Advices",
  "Announcements",
  "News",
  "Consultation",
  "Development",
];

const BlogCategories = ({
  selectedCategory,
  onCategoryChange,
}: BlogCategoriesProps) => {
  return (
    <div className="blog-categories">
      {categories.map((category) => (
        <button
          key={category}
          className={`blog-category ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default BlogCategories;