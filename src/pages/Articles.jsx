import { articles } from "../data/articles";
import ArticleCard from "../components/ArticleCard";

function Articles() {
    return (
        <main className="container">
            <section className="page-header">
                <span className="subtitle">DENTAL KNOWLEDGE</span>

                <h1>Dental Case Articles</h1>

                <p>
                    Explore clinical cases, treatment approaches, and dental
                    experiences.
                </p>
            </section>

            <section className="articles-grid">
                {articles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                ))}
            </section>
        </main>
    );
}

export default Articles;