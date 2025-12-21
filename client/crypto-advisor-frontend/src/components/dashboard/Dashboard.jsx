import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { dashboardAPI } from '../../services/api';
import NewsSection from './NewsSection';
import PricesSection from './PricesSection';
import InsightSection from './InsightSection';
import MemeSection from './MemeSection';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, logout } = useAuth();

  const fetchDashboard = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await dashboardAPI.getDashboard();
      setDashboardData(data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Failed to load dashboard. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <ErrorMessage message={error} onRetry={fetchDashboard} />
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-purple-700/50">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">
                Your Crypto Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchDashboard}
                className="p-2 text-purple-200 hover:text-white hover:bg-purple-700/50 rounded-lg transition-colors"
                title="Refresh"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
              <button
                className="p-2 text-purple-200 hover:text-white hover:bg-purple-700/50 rounded-lg transition-colors"
                title="Settings"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              <button
                onClick={logout}
                className="p-2 text-purple-200 hover:text-white hover:bg-purple-700/50 rounded-lg transition-colors"
                title="Logout"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-3 flex-1 overflow-hidden">
        {(() => {
          const prefs = dashboardData?.preferences || {};
          const isNewsPreferred = prefs.isNewsPreferred || false;
          const isChartsPreferred = prefs.isChartsPreferred || false;
          const isSocialPreferred = prefs.isSocialPreferred || false;
          const isFunPreferred = prefs.isFunPreferred || false;

          // Build sections array with priority information
          const sections = [
            {
              id: 'news',
              component: dashboardData?.news && dashboardData.news.length > 0 ? (
                <NewsSection 
                  news={dashboardData.news} 
                  isPreferred={isNewsPreferred}
                />
              ) : null,
              isPreferred: isNewsPreferred,
            },
            {
              id: 'prices',
              component: dashboardData?.prices && dashboardData.prices.length > 0 ? (
                <PricesSection 
                  prices={dashboardData.prices} 
                  isPreferred={isChartsPreferred}
                />
              ) : null,
              isPreferred: isChartsPreferred,
            },
            {
              id: 'insight',
              component: dashboardData?.insight ? (
                <InsightSection 
                  insight={dashboardData.insight} 
                  isPreferred={isSocialPreferred}
                />
              ) : null,
              isPreferred: isSocialPreferred,
            },
            {
              id: 'meme',
              component: dashboardData?.meme ? (
                <MemeSection 
                  meme={dashboardData.meme} 
                  isPreferred={isFunPreferred}
                />
              ) : null,
              isPreferred: isFunPreferred,
            },
          ].filter(section => section.component !== null);

          // Sort sections: preferred first
          sections.sort((a, b) => {
            if (a.isPreferred && !b.isPreferred) return -1;
            if (!a.isPreferred && b.isPreferred) return 1;
            return 0;
          });

          if (sections.length === 0) {
            return (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  No content available. Please check your preferences.
                </p>
              </div>
            );
          }

          // Fixed 2x2 grid layout - always 4 cells with equal sizing
          // Define fixed order: prices, news, insight, meme
          const sectionOrder = ['prices', 'news', 'insight', 'meme'];
          const sectionsMap = new Map(sections.map(s => [s.id, s]));
          
          return (
            <div className="grid grid-cols-2 gap-3 h-full" style={{ gridTemplateRows: '1fr 1fr' }}>
              {sectionOrder.map((sectionId) => {
                const section = sectionsMap.get(sectionId);
                return (
                  <div key={sectionId} className="flex flex-col h-full min-h-0">
                    {section ? section.component : (
                      <div className="bg-purple-800/20 rounded-lg p-3 h-full flex items-center justify-center">
                        <p className="text-purple-300 text-base">No content available</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })()}
      </main>
    </div>
  );
};

export default Dashboard;

