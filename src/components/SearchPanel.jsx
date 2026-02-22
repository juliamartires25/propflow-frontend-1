import { useState } from 'react';
import axios from 'axios';

export default function SearchPanel({ onResult, setLoading }) {
  const [postcode, setPostcode] = useState('');

  const handleSearch = async () => {
    if (!postcode.trim()) return;
    setLoading(true);
    try {
      const resp = await axios.get(
        `http://localhost:5000/api/retrofit?postcode=${postcode.trim()}`
      );
      onResult(resp.data);
    } catch (err) {
      alert('Could not fetch data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-gray-400">Enter UK Postcode</label>
      <input
        className="rounded p-2 text-black"
        placeholder="e.g. E5"
        value={postcode}
        onChange={e => setPostcode(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSearch()}
      />
      <button
        className="bg-green-500 hover:bg-green-600 rounded p-2 font-bold"
        onClick={handleSearch}
      >
        Analyse Area
      </button>
    </div>
  );
}
