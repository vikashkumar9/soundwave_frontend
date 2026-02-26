import axios from "axios";
import { useEffect, useState } from "react";
import Header from "../../components/Header";
import MusicForm from "./MusicForm";

const Artist = () => {
  const [music, setMusic] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const getmusic = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("http://localhost:3000/api/music", {
        withCredentials: true,
      });

      const list = Array.isArray(response.data?.music)
        ? response.data.music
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
  useEffect(() => {
    getmusic();
  }, []);
  console.log(music);
  return (
    <>
      {" "}
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800 p-6">
        <div className="flex items-center justify-center mb-16">
          <MusicForm getmusic={getmusic} />
        </div>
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
              <div
                key={item._id}
                className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="truncate text-lg font-semibold text-white uppercase">
                      {item.title}
                    </div>
                    <div className="min-w-0 max-w-[200px] truncate text-sm uppercase text-white/70">
                      Created by : {item.artist?.username}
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Artist;
