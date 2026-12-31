import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen, Dices, Lightbulb } from 'lucide-react';
import { SaveButton } from '../components/Cabinet';
import TopicVisual from '../components/TopicVisual';
import { getArticle } from '../services/api';
import './topic.css';

export default function TopicPage() {
  const { topicId } = useParams();
  // Remount for every article so the previous story never flashes during navigation.
  return <Reader key={topicId} id={topicId} />;
}

function Reader({ id }) {
  const navigate = useNavigate();
  const [article, setArticle] = useState();
  const [attempt, setAttempt] = useState(0);
  const retry = () => {
    setArticle(undefined);
    setAttempt(n => n + 1);
  };

  useEffect(() => {
    const controller = new AbortController();
    getArticle(id, controller.signal).then(data => {
      if (controller.signal.aborted) return;
      if (id === 'random' && data) navigate('/topics/' + data.id, { replace: true });
      else setArticle(data);
    }).catch(() => {
      if (!controller.signal.aborted) setArticle(null);
    });
    return () => controller.abort();
  }, [id, navigate, attempt]);

  useEffect(() => {
    if (!article) return;
    const previous = document.title;
    document.title = article.topic.title + ' — The Curiosity Machine';
    return () => { document.title = previous; };
  }, [article]);

  return (
    <div className="reader">
      <div className="reader-nav">
        <Link to="/learning"><ArrowLeft size={16} /> Back to Learn</Link>
        <Link to="/topics/random"><Dices size={16} /> Random topic</Link>
      </div>
      {article === undefined ? (
        <div role="status" className="space-y-6 py-10">
          <span className="sr-only">Opening article…</span>
          <div className="skeleton h-4 w-40" />
          <div className="skeleton h-16 w-4/5" />
          <div className="skeleton h-6 w-2/3" />
          <div className="skeleton h-64" />
        </div>
      ) : article ? (
        <Article article={article} retry={retry} />
      ) : (
        <div role="alert" className="py-16">
          <h1 className="font-display text-3xl">We couldn’t open this topic.</h1>
          <button className="mt-6 underline" onClick={retry}>Try again</button>
        </div>
      )}
    </div>
  );
}

function textList(value) {
  return Array.isArray(value) ? value.filter(line => typeof line === 'string' && line.trim()) : [];
}

function Article({ article, retry }) {
  const { topic, details, related_topics: related = [] } = article;
  const paragraphs = typeof details?.overview === 'string' ? details.overview.split(/\n\s*\n/) : [];
  const facts = textList(details?.key_facts);
  const questions = textList(details?.further_questions);
  const categoryLink = '/learning?category=' + topic.category_id;
  return (
    <article>
      <div className="reader-cover">
        <div>
          <Link to={categoryLink} className="reader-label">
            <BookOpen size={16} /> {topic.category_name || 'Learn'} · File {String(topic.id).padStart(2, '0')}
          </Link>
          <h1>{topic.title}</h1>
          <p>{typeof details?.hook === 'string' ? details.hook : topic.description}</p>
          <SaveButton world="learn" title={topic.title} description={topic.description} url={`/topics/${topic.id}`} />
        </div>
        <div className="reader-illustration" aria-hidden="true">
          <TopicVisual title={topic.title} categoryName={topic.category_name} />
        </div>
      </div>

      {details ? (
        <div className="reader-body">
          <div className="reader-prose">
            <section>
              <h2>The story</h2>
              {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </section>
            {typeof details.why_it_matters === 'string' && (
              <section>
                <h2>Why it matters</h2>
                <p>{details.why_it_matters}</p>
              </section>
            )}
          </div>
          {facts.length > 0 && (
            <aside className="reader-facts">
              <h2><Lightbulb size={20} /> Key facts</h2>
              <ol>
                {facts.map((fact, i) => <li key={i}>{fact}</li>)}
              </ol>
            </aside>
          )}
        </div>
      ) : (
        <p role="status" className="py-8">You’re reading a saved preview. The full article is temporarily unavailable.{' '}
          <button className="underline" onClick={retry}>Retry</button>
        </p>
      )}

      {questions.length > 0 && (
        <section className="reader-questions">
          <h2>Questions to explore</h2>
          <ul>{questions.map((question, i) => <li key={i}>{question}</li>)}</ul>
        </section>
      )}
      <section className="reader-related">
        <h2>Keep exploring</h2>
        {related.map(other => (
          <Link key={other.id} to={`/topics/${other.id}`}>
            {other.title} <ArrowUpRight size={19} />
          </Link>
        ))}
        <Link to={categoryLink}>More in {topic.category_name || 'Learn'} <ArrowUpRight size={19} /></Link>
      </section>
    </article>
  );
}
