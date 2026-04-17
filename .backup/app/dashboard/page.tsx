import { Suspense } from 'react';

async function getOverviewData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  try {
    const response = await fetch(`${baseUrl}/api/analytics/overview`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch overview data');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching overview:', error);
    return null;
  }
}

export default async function DashboardPage() {
  const data = await getOverviewData();

  if (!data) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Unable to load dashboard</h2>
          <p className="mt-2 text-gray-600">Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">AgentClinic Dashboard</h2>
        <p className="mt-1 text-gray-600">Monitor your AI agent population and clinic operations</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Active Patients</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{data.active_patients}</dd>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Open Visits</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{data.open_visits}</dd>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate">Resolution Rate</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">
              {(data.resolution_rate * 100).toFixed(1)}%
            </dd>
          </div>
        </div>
      </div>

      {/* Recent visits */}
      <div className="bg-white shadow rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Visits</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          {data.recent_visits.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No visits yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Agent
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      State
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Severity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {data.recent_visits.map((visit: any) => (
                    <tr key={visit.visit_id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {visit.agent_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          visit.state === 'RESOLVED' ? 'bg-green-100 text-green-800' :
                          visit.state === 'UNRESOLVED' ? 'bg-red-100 text-red-800' :
                          visit.state === 'AWAITING_FOLLOWUP' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {visit.state}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {visit.severity ?? '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(visit.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
