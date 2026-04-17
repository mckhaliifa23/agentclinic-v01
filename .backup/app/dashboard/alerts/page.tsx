async function getReferrals() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  try {
    const response = await fetch(`${baseUrl}/api/referrals`, {
      cache: 'no-store',
    });

    if (response.ok) {
      return await response.json();
    }

    return { referrals: [] };
  } catch (error) {
    console.error('Error fetching referrals:', error);
    return { referrals: [] };
  }
}

export default async function AlertsPage() {
  const data = await getReferrals();

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Alerts</h2>
        <p className="mt-1 text-gray-600">Referrals and chronic condition alerts</p>
      </div>

      {/* Referral Queue */}
      <div className="bg-white shadow rounded-lg mb-6">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Referral Queue
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Patients who have exhausted treatment options
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          {data.referrals.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No pending referrals</p>
          ) : (
            <div className="space-y-4">
              {data.referrals.map((referral: any) => (
                <div key={referral.referral_id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{referral.agent_name}</h4>
                      <p className="text-sm text-gray-600">{referral.ailment_name}</p>
                    </div>
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">
                      Referral Required
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">{referral.recommendation}</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Created: {new Date(referral.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chronic Conditions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Chronic Condition Alerts
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Patients with recurring ailments (3+ occurrences in 30 days)
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <p className="text-gray-500 text-center py-4">
            No chronic condition alerts at this time
          </p>
        </div>
      </div>
    </div>
  );
}
