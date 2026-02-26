import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [music, setMusic] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getmusic = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get("http://localhost:3000/api/allmusic", {
          withCredentials: true,
        });

        const list = Array.isArray(response.data?.data)
          ? response.data.data
          : [];
        setMusic(list);
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to load music",
        );
      } finally {
        setLoading(false);
      }
    };
    getmusic();
  }, []);
  console.log(music);
  return (
    <div>
      <Header />
      <div className="relative flex min-h-[70vh] flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800 text-center px-6">
        <h1 className="text-5xl font-bold text-white mb-6 tracking-wide">
          🎵 Welcome to{" "}
          <span className="italic tracking-wide font-serif bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 text-transparent bg-clip-text drop-shadow">
            SoundWave
          </span>
        </h1>

        <p className="max-w-2xl text-white/80 text-lg mb-8">
          Discover amazing tracks from talented artists around the world. Stream
          your favorite music anytime, anywhere.
        </p>

        <a
          href="#music"
          className="rounded-full bg-white px-8 py-3 text-lg font-semibold text-emerald-900 shadow-xl transition hover:scale-105 hover:bg-white/90"
        >
          Listen Music
        </a>
      </div>
      <div
        id="music"
        className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800 p-6"
      >
        <div className="flex items-center justify-center mb-16"></div>
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-wide text-white">
              Music
            </h1>
            <div className="text-xl text-white/70">
              {loading
                ? "Loading…"
                : `${music.length} track${music.length === 1 ? "" : "s"}`}
            </div>
          </div>

          {error ? (
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white">
              {error}
            </div>
          ) : null}

          <div className="grid gap-4">
            {music.map((item) => (
              <Link
                to={`/music/${item._id}`}
                key={item._id}
                className="rounded-2xl border border-white/20 bg-white/10 p-4
                backdrop-blur"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="truncate text-lg font-semibold uppercase text-white">
                      {item.title}
                    </div>
                    <div className="min-w-0 max-w-[200px] truncate uppercase text-sm text-white/70">
                      {item.artist?.username}
                    </div>
                  </div>

                  <div className="w-full sm:w-96">
                    <audio
                      className="w-full"
                      controls
                      preload="none"
                      src={item.uri}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
