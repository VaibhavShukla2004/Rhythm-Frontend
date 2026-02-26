import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [track, setTrack] = useState("");
  const [artist, setArtist] = useState("");
  const [lyrics, setLyrics] = useState([]);
  const navigate = useNavigate();

  const handleSearch = async () => {
    try {
      const res = await API.get(
        `/song/lyrics?track_name=${track}&artist_name=${artist}`
      );

      setLyrics(res.data.slice(0, 5));
    } catch {
      alert("Lyrics not found");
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

      <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg overflow-y-auto space-y-4">
        {lyrics.length === 0 ? (
          <p className="text-gray-400">Lyrics will appear here...</p>
        ) : (
          lyrics.map((line, index) => (
            <div
              key={index}
              className="bg-gray-50 p-4 rounded-xl shadow-sm border text-sm text-gray-700"
            >
              {line.text}
            </div>
          ))
        )}
      </div>

    </div>
  );
}