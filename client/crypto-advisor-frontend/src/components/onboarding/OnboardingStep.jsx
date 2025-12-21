import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { onboardingAPI } from '../../services/api';
import CryptoAssetsSelector from './CryptoAssetsSelector';
import InvestorTypeSelector from './InvestorTypeSelector';
import ContentTypesSelector from './ContentTypesSelector';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

const OnboardingStep = () => {
  const [step, setStep] = useState(1);
  const [cryptoAssets, setCryptoAssets] = useState([]);
  const [investorType, setInvestorType] = useState('');
  const [contentTypes, setContentTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { updateOnboardingStatus } = useAuth();
  const navigate = useNavigate();

  const totalSteps = 3;

  const canProceed = () => {
    switch (step) {
      case 1:
        return cryptoAssets.length > 0;
      case 2:
        return investorType !== '';
      case 3:
        return contentTypes.length > 0;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed()) {
      if (step < totalSteps) {
        setStep(step + 1);
        setError('');
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setError('');
    }
  };

  const handleSubmit = async () => {
    if (!canProceed()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await onboardingAPI.savePreferences(
        cryptoAssets,
        investorType,
        contentTypes
      );
      updateOnboardingStatus(true);
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Failed to save preferences. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <CryptoAssetsSelector
            selectedAssets={cryptoAssets}
            onSelectionChange={setCryptoAssets}
          />
        );
      case 2:
        return (
          <InvestorTypeSelector
            selectedType={investorType}
            onSelectionChange={setInvestorType}
          />
        );
      case 3:
        return (
          <ContentTypesSelector
            selectedTypes={contentTypes}
            onSelectionChange={setContentTypes}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to Crypto Advisor!
          </h1>
          <p className="text-gray-600">
            Let's personalize your dashboard experience
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round((step / totalSteps) * 100)}% complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-crypto-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        {error && <ErrorMessage message={error} className="mb-6" />}

        <div className="mb-8">{renderStep()}</div>

        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={step === 1 || loading}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-crypto-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed() || loading}
            className="px-6 py-2 bg-crypto-primary text-white rounded-lg font-medium hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-crypto-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <span className="flex items-center">
                <LoadingSpinner size="sm" className="mr-2" />
                Saving...
              </span>
            ) : step === totalSteps ? (
              'Complete Setup'
            ) : (
              'Next'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingStep;

