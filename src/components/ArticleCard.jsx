import { Link } from "react-router-dom";

function ArticleCard({ article }) {
    return (
        <Link to={`/article/${article.id}`} className="article-card">
            <img src={article.image} alt={article.title} />

            <div className="card-content">
                <span className="category">{article.category}</span>

                <h2>{article.title}</h2>

                <p>{article.description}</p>

                <span className="read-more">Read Article →</span>
            </div>
        </Link>
    );
}

export default ArticleCard;