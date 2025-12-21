import FeedbackButtons from './FeedbackButtons';

const NewsSection = ({ news, isPreferred = false }) => {
  if (!news || news.length === 0) {
    return null;
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Adjust styling based on preference - dark theme matching Figma
  const containerClass = isPreferred
    ? "bg-purple-800/40 rounded-lg p-3 border border-blue-400 h-full flex flex-col relative"
    : "bg-purple-800/30 rounded-lg p-3 h-full flex flex-col relative";
  const titleClass = "text-base font-semibold text-white mb-2 flex-shrink-0 flex items-center gap-2";

  return (
    <div className={containerClass}>
      {isPreferred && (
        <div className="absolute top-2 right-2 flex items-center gap-1 text-blue-400 text-sm font-medium">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>Preferred</span>
        </div>
      )}
      <h2 className={titleClass}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
        Market News
      </h2>
      <div className="space-y-1.5 flex-1 overflow-y-auto min-h-0">
        {news.map((article) => (
          <div
            key={article.id}
            className="border-b border-purple-700/50 pb-2 last:border-b-0 last:pb-0"
          >
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-purple-300 transition-colors"
            >
              <h3 className="font-semibold text-base text-white mb-1 hover:underline">
                {article.title}
              </h3>
              <div className="flex items-center text-sm text-purple-300 mb-1">
                <span>{article.source}</span>
                <span className="mx-2">•</span>
                <span>{formatDate(article.publishedAt)}</span>
                {article.votes > 0 && (
                  <>
                    <span className="mx-2">•</span>
                    <span>{article.votes} votes</span>
                  </>
                )}
              </div>
            </a>
            <FeedbackButtons contentType="news" contentId={article.id} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;

