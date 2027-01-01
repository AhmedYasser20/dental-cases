import { Link, useParams } from "react-router-dom";
import { articles } from "../data/articles";

function ArticleDetails() {
    const { id } = useParams();

    const article = articles.find(
        (item) => item.id === Number(id)
    );

    if (!article) {
        return (
            <main className="container">
                <h1>Article not found</h1>
                <Link to="/">Back to Articles</Link>
            </main>
        );
    }

    return (
        <main className="container details-container">
            <Link to="/" className="back-link">
                ← Back to Articles
            </Link>

            <article className="article-details">
                <span className="category">{article.category}</span>

                <h1>{article.title}</h1>

                <div className="article-meta">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                </div>

                <img
                    src={article.image}
                    alt={article.title}
                    className="details-image"
                />

                <p className="article-description">
                    {article.description}
                </p>

                <div className="article-content">
                    {article.content.split("\n").filter(Boolean).map((paragraph, index) => (
                        <p key={index}>{paragraph.trim()}</p>
                    ))}
                </div>
            </article>
        </main>
    );
}

export default ArticleDetails;