async function getAilments() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  try {
    const response = await fetch(`${baseUrl}/api/ailments`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch ailments');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching ailments:', error);
    return { ailments: [] };
  }
}

export default async function AilmentsPage() {
  const data = await getAilments();

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Ailments</h2>
        <p className="mt-1 text-gray-600">Catalog of known AI agent ailments</p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Ailment Catalog ({data.ailments.length})
          </h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          {data.ailments.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No ailments in catalog</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.ailments.map((ailment: any) => (
                <div key={ailment.ailment_code} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{ailment.ailment_name}</h4>
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      ailment.status === 'verified' ? 'bg-green-100 text-green-800' :
                      ailment.status === 'auto_detected' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {ailment.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{ailment.ailment_code}</p>
                  <p className="text-sm text-gray-500 mb-3">{ailment.description}</p>
                  <div className="mb-2">
                    <span className="text-xs font-medium text-gray-500">Category:</span>
                    <span className="ml-1 text-xs text-gray-700">{ailment.category}</span>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500">Symptoms:</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {ailment.symptom_patterns.slice(0, 3).map((pattern: string, i: number) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                          {pattern}
                        </span>
                      ))}
                      {ailment.symptom_patterns.length > 3 && (
                        <span className="text-xs text-gray-500">+{ailment.symptom_patterns.length - 3} more</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
