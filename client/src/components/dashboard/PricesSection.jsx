import FeedbackButtons from './FeedbackButtons';

const PricesSection = ({ prices, isPreferred = false }) => {
  if (!prices || prices.length === 0) {
    return null;
  }

  const formatPrice = (price) => {
    if (price >= 1) {
      return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `$${price.toFixed(6)}`;
  };

  const formatChange = (change) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  // Adjust styling based on preference - dark theme matching Figma
  const containerClass = isPreferred
    ? "bg-purple-800/40 rounded-lg p-3 border border-green-400 h-full flex flex-col relative"
    : "bg-purple-800/30 rounded-lg p-3 h-full flex flex-col relative";
  const titleClass = "text-base font-semibold text-white mb-2 flex-shrink-0 flex items-center gap-2";

  return (
    <div className={containerClass}>
      {isPreferred && (
        <div className="absolute top-2 right-2 flex items-center gap-1 text-green-400 text-sm font-medium">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>Preferred</span>
        </div>
      )}
      <h2 className={titleClass}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Coin Prices
      </h2>
      <div className="overflow-y-auto overflow-x-auto flex-1 min-h-0">
        <table className="w-full text-base">
          <thead>
            <tr className="border-b border-purple-700/50">
              <th className="text-left py-2 px-3 font-semibold text-purple-200 text-sm">
                Coin
              </th>
              <th className="text-right py-2 px-3 font-semibold text-purple-200 text-sm">
                Price
              </th>
              <th className="text-right py-2 px-3 font-semibold text-purple-200 text-sm">
                24h Change
              </th>
            </tr>
          </thead>
          <tbody>
            {prices.map((coin) => (
              <tr
                key={coin.id}
                className="border-b border-purple-700/30 hover:bg-purple-700/20 transition-colors"
              >
                <td className="py-2 px-3">
                  <div className="font-medium text-white text-base">
                    {coin.name || coin.id}
                  </div>
                </td>
                <td className="py-2 px-3 text-right font-medium text-white text-base">
                  {formatPrice(coin.price)}
                </td>
                <td
                  className={`py-2 px-3 text-right font-medium text-base ${
                    coin.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  <div className="flex items-center justify-end">
                    {coin.change24h >= 0 ? (
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                    {formatChange(coin.change24h)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex-shrink-0">
        <FeedbackButtons contentType="prices" contentId="prices-section" />
      </div>
    </div>
  );
};

export default PricesSection;

