import type { BlogPost } from "../../types/blog";
import { CalendarDays, UserRound } from "lucide-react";
import "./SingleBlog.css";
import { Fragment } from "react/jsx-runtime";
import quote from "../../assets/images/292.png";
import {
	faArrowLeftLong,
	faArrowRightLong,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import author from "../../assets/images/297.png";
import Button from "../common/Button";
import Roseanee from "../../assets/images/singleblog-review2.png.png"

interface BlogArticleProps {
	blog: BlogPost;
}

const BlogArticle = ({ blog }: BlogArticleProps) => {
	return (
		<article className="single-blog-article">
			<div className="single-blog-featured-image">
				<img
					src={blog.image}
					alt={blog.title}
				/>
			</div>

			<h1 className="single-blog-title">{blog.title}</h1>

			<div className="single-blog-meta">
				<span>
					<UserRound size={15} />
					Posted by {blog.author}
				</span>

				<span>
					<CalendarDays size={15} />
					{blog.date}
				</span>
			</div>

			<div className="single-blog-text">
				{blog.content.map((paragraph, index) => (
					<Fragment key={index}>
						<p>{paragraph}</p>
						{index === 0 && blog.quote && (
							<blockquote className="single-blog-quote">
								<img
									src={quote}
									alt="big quotation mark"
								/>
								{blog.quote}
							</blockquote>
						)}
					</Fragment>
				))}
			</div>

			<strong>Related Tags</strong>
			{blog.tags && (
				<div className="single-blog-tags">
					{blog.tags.map((tag) => (
						<span key={tag}>{tag}</span>
					))}
				</div>
			)}
			<div className="single-blog-author">
				<div className="single-blog-arrows">
					<span>
						Prev
						<FontAwesomeIcon icon={faArrowLeftLong} />
					</span>
					<span>
						Next
						<FontAwesomeIcon icon={faArrowRightLong} />
					</span>
				</div>
				<div className="single-blog-author-content-container">
					<div className="single-blog-author-content">
						<img
							src={author}
							alt=""
						/>
						<h3>Billy wallson</h3>
						<h4>Senior Director</h4>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation ullamco laboris
							nisi ut ali,
						</p>
					</div>
				</div>
			</div>
			<div className="single-blog-comments">
				<span>2 Comments</span>
				<div className="single-blog-comment">
					<img
						src={Roseanee}
						alt=""
					/>
					<div className="single-blog-comment-content">
						<h3>Roseanne Williams</h3>
						<h6>Dec 29, 2022</h6>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation.
						</p>
					</div>
					<Button>Reply</Button>
				</div>

				<div className="single-blog-comment">
					<img
						src={Roseanee}
						alt=""
					/>
					<div className="single-blog-comment-content">
						<h3>Roseanne Williams</h3>
						<h6>Dec 29, 2022</h6>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation.
						</p>
					</div>
					<Button>Reply</Button>
				</div>
			</div>
			<div className="single-blog-reply">
				<span>
					Leave a Comment
				</span>
				<form action="" className="single-blog-reply-form">
					<textarea name="" id="" className="" placeholder=" Enter Your comment here..."></textarea>
					<div className="input-group">
						<input type="text" placeholder="Your name" />
						<input type="email" placeholder="Your e-mail" />
					</div>
					<input type="text" placeholder="Your topic" />
					<Button>Post Comment</Button>
				</form>
			</div>
		</article>
	);
};

export default BlogArticle;
