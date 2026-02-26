import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Music Lyrics App</h1>

      <div className="mb-6 text-center">
        <p>Search lyrics by track and artist</p>
        <p>JWT protected backend</p>
      </div>

      <div className="space-x-4">
        <Link
          to="/login"
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="px-6 py-2 bg-gray-700 text-white rounded"
        >
          Register
        </Link>
      </div>
    </div>
  );
}