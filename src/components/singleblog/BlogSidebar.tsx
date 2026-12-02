
import { Search} from "lucide-react";
import { Link } from "react-router-dom";
import { mockBlogs } from "../../data/mockBlogs";
import "./SingleBlog.css";

const popularCategories = [
  "Advices",
  "Announcements",
  "News",
  "Consultation",
  "Development",
];

const popularTags = [
  "Ice Cream",
  "Business",
  "Food",
  "Dessert",
  "Lifestyle",
  "Tips",
];

const BlogSidebar = () => {
  const recentBlogs = [...mockBlogs]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  return (
    <aside className="blog-sidebar">

      {/* Search */}
      <section className="sidebar-widget">
        <h3>Search News</h3>

        <form className="sidebar-search">
          <input
            type="text"
            placeholder="Search here..."
          />

          <button type="submit" aria-label="Search">
            <Search size={18} />
          </button>
        </form>
      </section>

      {/* Popular Categories */}
      <section className="sidebar-widget">
        <h3>Popular Category</h3>

        <ul className="sidebar-category-list">
          <li>Digital Banking</li>
          <li>Business Consulting</li>
          <li>Consulting</li>
          <li>Business & Finance</li>
        </ul>
      </section>

      {/* Social Media */}
      <section className="sidebar-widget">
        <h3>Follow Us</h3>

        <div className="sidebar-socials">
          {/* <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
          <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
          <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
          <a href="#" aria-label="YouTube"><Youtube size={18} /></a> */}
        </div>
      </section>

      {/* Tags */}
      <section className="sidebar-widget">
        <h3>Tags</h3>

        <div className="sidebar-tags">
          <span>Assistant</span>
          <span>Advice</span>
          <span>Virtual</span>
          <span>Design</span>
          <span>Blog</span>
          <span>Support</span>
          <span>Finance</span>
          <span>Projects</span>
        </div>
      </section>

      {/* Recent Feeds */}
      <section className="sidebar-widget">
        <h3>Recent Feeds</h3>

        <div className="sidebar-recent-posts">
          {recentBlogs.map((blog) => (
            <Link
              to={`/blog/${blog.id}`}
              className="sidebar-recent-post"
              key={blog.id}
            >
              <img src={blog.image} alt={blog.title} />

              <div>
                <h4>{blog.title}</h4>
                <span>{blog.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </aside>
  );
};

export default BlogSidebar;
