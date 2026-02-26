import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [track, setTrack] = useState("");
  const [artist, setArtist] = useState("");
  const [lyrics, setLyrics] = useState([]);
  const [allLyrics, setAllLyrics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [history, setHistory] = useState([]);

  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!track || !artist) return;

    try {
      setLoading(true);
      setShowAll(false);

      const res = await API.get(
        `/song/lyrics?track_name=${track}&artist_name=${artist}`
      );

      setAllLyrics(res.data);
      setLyrics(res.data.slice(0, 5));

      setHistory(prev => [
        { track, artist },
        ...prev.slice(0, 4) // keep last 5 searches
      ]);

    } catch {
      alert("Lyrics not found");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100 p-6">

      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Search Lyrics</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <input
          className="flex-1 p-2 border rounded"
          placeholder="Track Name"
          onChange={(e) => setTrack(e.target.value)}
        />

        <input
          className="flex-1 p-2 border rounded"
          placeholder="Artist Name"
          onChange={(e) => setArtist(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 rounded"
        >
          Go
        </button>
      </div>

      {/* search history ui */}
      {history.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm text-gray-500 mb-2">Recent Searches</h3>
          <div className="flex gap-2 flex-wrap">
            {history.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  setTrack(item.track);
                  setArtist(item.artist);
                }}
                className="px-3 py-1 bg-gray-200 text-xs rounded-full hover:bg-gray-300"
              >
                {item.track} - {item.artist}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg overflow-y-auto space-y-4 relative">

        {loading && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          </div>
        )}

        {!loading && lyrics.length === 0 && (
          <p className="text-gray-400">Lyrics will appear here...</p>
        )}

        {!loading && lyrics.map((line, index) => (
          <div
            key={index}
            className="bg-gray-50 p-4 rounded-xl shadow-sm border text-sm text-gray-700 transition-all duration-300 hover:shadow-md hover:-translate-y-1 opacity-0 animate-[fadeIn_0.4s_ease-in_forwards]"
          >
            {line.text}
          </div>
        ))}

      </div>

      {allLyrics.length > 5 && (
        <button
          onClick={() => {
            if (showAll) {
              setLyrics(allLyrics.slice(0, 5));
            } else {
              setLyrics(allLyrics);
            }
            setShowAll(!showAll);
          }}
          className="mt-4 text-blue-600 text-sm hover:underline"
        >
          {showAll ? "Show Less" : "Show Full Lyrics"}
        </button>
      )}

    </div>
  );
}