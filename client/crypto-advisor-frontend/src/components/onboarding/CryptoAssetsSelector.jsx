import { CRYPTO_ASSETS } from '../../utils/constants';

const CryptoAssetsSelector = ({ selectedAssets, onSelectionChange }) => {
  const toggleAsset = (assetId) => {
    if (selectedAssets.includes(assetId)) {
      onSelectionChange(selectedAssets.filter((id) => id !== assetId));
    } else {
      onSelectionChange([...selectedAssets, assetId]);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Which crypto assets are you interested in?
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Select at least one cryptocurrency you'd like to track
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CRYPTO_ASSETS.map((asset) => (
          <label
            key={asset.id}
            className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedAssets.includes(asset.id)
                ? 'border-crypto-primary bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="checkbox"
              checked={selectedAssets.includes(asset.id)}
              onChange={() => toggleAsset(asset.id)}
              className="sr-only"
            />
            <div className="flex items-center w-full">
              <div
                className={`flex-shrink-0 w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                  selectedAssets.includes(asset.id)
                    ? 'border-crypto-primary bg-crypto-primary'
                    : 'border-gray-300'
                }`}
              >
                {selectedAssets.includes(asset.id) && (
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
                <div className="font-medium text-gray-900">{asset.name}</div>
                <div className="text-sm text-gray-500">{asset.symbol}</div>
              </div>
            </div>
          </label>
        ))}
      </div>
      {selectedAssets.length === 0 && (
        <p className="mt-4 text-sm text-red-600">
          Please select at least one crypto asset
        </p>
      )}
    </div>
  );
};

export default CryptoAssetsSelector;

