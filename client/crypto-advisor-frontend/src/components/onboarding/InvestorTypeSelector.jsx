import { INVESTOR_TYPES } from '../../utils/constants';

const InvestorTypeSelector = ({ selectedType, onSelectionChange }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        What type of investor are you?
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Choose the option that best describes your investment style
      </p>
      <div className="space-y-3">
        {INVESTOR_TYPES.map((type) => (
          <label
            key={type}
            className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedType === type
                ? 'border-crypto-primary bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="investorType"
              value={type}
              checked={selectedType === type}
              onChange={(e) => onSelectionChange(e.target.value)}
              className="sr-only"
            />
            <div
              className={`flex-shrink-0 w-5 h-5 border-2 rounded-full mr-3 flex items-center justify-center ${
                selectedType === type
                  ? 'border-crypto-primary'
                  : 'border-gray-300'
              }`}
            >
              {selectedType === type && (
                <div className="w-3 h-3 bg-crypto-primary rounded-full"></div>
              )}
            </div>
            <span className="font-medium text-gray-900">{type}</span>
          </label>
        ))}
      </div>
      {!selectedType && (
        <p className="mt-4 text-sm text-red-600">
          Please select an investor type
        </p>
      )}
    </div>
  );
};

export default InvestorTypeSelector;

