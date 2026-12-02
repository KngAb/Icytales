
import { useParams, Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import { mockBlogs } from "../data/mockBlogs";
import BlogArticle from "../components/singleblog/BlogArticle";
import BlogSidebar from "../components/singleblog/BlogSidebar";
import "../components/singleblog/SingleBlog.css";

const SingleBlog = () => {
  const { id } = useParams<{ id: string }>();

  const blog = mockBlogs.find(
    (post) => post.id === Number(id)
  );

  if (!blog) {
    return (
      <main className="single-blog-page">
        <PageHeader title="Blog" currentPage="Blog" />
        <div className="single-blog-not-found">
          <h2>Blog post not found</h2>
          <Link to="/blog">Back to Blog</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="single-blog-page">
      <PageHeader
        title="Blog Details"
        currentPage="Blog / Blog Details"
      />

      <div className="single-blog-container">
        <div className="single-blog-content">
          <BlogArticle blog={blog} />
          <BlogSidebar />
        </div>
      </div>
    </main>
  );
};

export default SingleBlog;
