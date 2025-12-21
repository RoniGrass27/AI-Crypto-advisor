import { CONTENT_TYPES } from '../../utils/constants';

const ContentTypesSelector = ({ selectedTypes, onSelectionChange }) => {
  const toggleType = (type) => {
    if (selectedTypes.includes(type)) {
      onSelectionChange(selectedTypes.filter((t) => t !== type));
    } else {
      onSelectionChange([...selectedTypes, type]);
    }
  };

  const typeDescriptions = {
    'Market News': 'Latest cryptocurrency news and updates',
    Charts: 'Price charts and market data',
    Social: 'AI insights and social sentiment',
    Fun: 'Crypto memes and fun content',
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        What kind of content would you like to see?
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Select at least one content type for your dashboard
      </p>
      <div className="space-y-3">
        {CONTENT_TYPES.map((type) => (
          <label
            key={type}
            className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedTypes.includes(type)
                ? 'border-crypto-primary bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="checkbox"
              checked={selectedTypes.includes(type)}
              onChange={() => toggleType(type)}
              className="sr-only"
            />
            <div className="flex items-center w-full">
              <div
                className={`flex-shrink-0 w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                  selectedTypes.includes(type)
                    ? 'border-crypto-primary bg-crypto-primary'
                    : 'border-gray-300'
                }`}
              >
                {selectedTypes.includes(type) && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div>
                <div className="font-medium text-gray-900">{type}</div>
                <div className="text-sm text-gray-500">
                  {typeDescriptions[type]}
                </div>
              </div>
            </div>
          </label>
        ))}
      </div>
      {selectedTypes.length === 0 && (
        <p className="mt-4 text-sm text-red-600">
          Please select at least one content type
        </p>
      )}
    </div>
  );
};

export default ContentTypesSelector;

