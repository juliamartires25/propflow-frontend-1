export default function ResultsPanel({ data, onSelectProperty }) {
  const scoreColour = data.rps_score >= 70 ? 'text-red-400'
                    : data.rps_score >= 40 ? 'text-yellow-400'
                    : 'text-green-400';

  return (
    <div className="flex flex-col gap-3">
      {/* Score card */}
      <div className="bg-gray-800 rounded p-3">
        <p className="text-gray-400 text-sm">Retrofit Priority Score</p>
        <p className={`text-4xl font-bold ${scoreColour}`}>
          {data.rps_score}<span className="text-lg">/100</span>
        </p>
        <p className="text-gray-400 text-xs mt-1">
          Avg EPC Band: <strong>{data.epc_avg_band}</strong> · 
          Flood: <strong>{data.flood_risk}</strong>
        </p>
      </div>

      {/* Score breakdown */}
      <div className="bg-gray-800 rounded p-3 text-xs text-gray-300">
        <p className="font-bold mb-1">Score Breakdown:</p>
        {Object.entries(data.breakdown || {}).map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <span>{k.replace('_component','').replace('_',' ')}</span>
            <span>{v}/{ k==='epc_component'?35:k==='flood_component'?25:20}</span>
          </div>
        ))}
      </div>

      {/* Top priority properties */}
      <p className="text-sm font-bold text-gray-300">
        Priority Properties ({data.top_properties?.length || 0})
      </p>
      {data.top_properties?.map((prop, i) => (
        <div
          key={i}
          className="bg-gray-800 rounded p-2 cursor-pointer hover:bg-gray-700"
          onClick={() => onSelectProperty(prop)}
        >
          <p className="text-xs text-gray-300 truncate">{prop.address}</p>
          <span className={`text-sm font-bold ${
            prop.epc_band === 'G' || prop.epc_band === 'F' 
              ? 'text-red-400' : 'text-yellow-400'
          }`}>
            EPC {prop.epc_band}
          </span>
        </div>
      ))}
    </div>
  );
}
