import FeedbackButtons from './FeedbackButtons';

const InsightSection = ({ insight, isPreferred = false }) => {
  if (!insight) {
    return null;
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Adjust styling based on preference - dark theme matching Figma
  const containerClass = isPreferred
    ? "bg-purple-800/40 rounded-lg p-3 border border-purple-400 h-full flex flex-col relative"
    : "bg-purple-800/30 rounded-lg p-3 h-full flex flex-col relative";
  const titleClass = "text-base font-semibold text-white mb-2 flex-shrink-0 flex items-center gap-2";

  return (
    <div className={containerClass}>
      {isPreferred && (
        <div className="absolute top-2 right-2 flex items-center gap-1 text-purple-400 text-sm font-medium">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>Preferred</span>
        </div>
      )}
      <h2 className={titleClass}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        AI Insight
      </h2>
      {insight.investorType && (
        <div className="mb-2 flex-shrink-0 flex gap-2">
          <span className="inline-block px-2 py-0.5 bg-purple-700/50 text-purple-200 rounded-full text-sm font-medium">
            {insight.investorType}
          </span>
        </div>
      )}
      <div className="flex-1 overflow-y-auto mb-2 min-h-0">
        <p className="text-white leading-relaxed whitespace-pre-line text-sm">
          {insight.content}
        </p>
      </div>
      <div className="flex-shrink-0">
        <FeedbackButtons contentType="insight" contentId={insight.id} />
      </div>
    </div>
  );
};

export default InsightSection;

