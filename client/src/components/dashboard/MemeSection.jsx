import FeedbackButtons from './FeedbackButtons';

const MemeSection = ({ meme, isPreferred = false }) => {
  if (!meme) {
    return null;
  }

  // Adjust styling based on preference - dark theme matching Figma
  const containerClass = isPreferred
    ? "bg-purple-800/40 rounded-lg p-3 border border-orange-400 h-full flex flex-col relative"
    : "bg-purple-800/30 rounded-lg p-3 h-full flex flex-col relative";
  const titleClass = "text-base font-semibold text-white mb-2 flex-shrink-0 flex items-center gap-2";

  return (
    <div className={containerClass}>
      {isPreferred && (
        <div className="absolute top-2 right-2 flex items-center gap-1 text-orange-400 text-sm font-medium">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>Preferred</span>
        </div>
      )}
      <h2 className={titleClass}>
        <span className="text-xl">😊</span>
        Crypto Meme
      </h2>
      <div className="space-y-2 flex-1 flex flex-col min-h-0 overflow-y-auto">
        <div className="rounded-lg overflow-hidden bg-purple-900/50 flex items-center justify-center flex-shrink-0 max-h-[40%] min-h-[200px]">
          <img
            src={meme.imageUrl}
            alt={meme.title}
            className="max-w-full max-h-full object-contain"
            onError={(e) => {
              e.target.src =
                'https://via.placeholder.com/400x300?text=Crypto+Meme';
            }}
          />
        </div>
        <div className="flex-shrink-0">
          <h3 className="font-semibold text-base text-white mb-1">{meme.title}</h3>
          {meme.url && (
            <a
              href={meme.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-purple-300 hover:text-purple-200 hover:underline"
            >
              View on Reddit →
            </a>
          )}
        </div>
        <FeedbackButtons contentType="meme" contentId={meme.id} />
      </div>
    </div>
  );
};

export default MemeSection;

