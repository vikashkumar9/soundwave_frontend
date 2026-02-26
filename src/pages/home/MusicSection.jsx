import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const MusicSection = () => {
  const { id } = useParams();
  const [music, setMusic] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // ✅ FIXED

  useEffect(() => {
    const getSingleMusic = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/music/${id}`,
          { withCredentials: true },
        );
        setMusic(response.data.music);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getSingleMusic();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-900 text-white text-xl">
        Loading Music...
      </div>
    );
  }

  if (!music) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-900 text-white text-xl">
        Music not found
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-4 bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800 flex flex-col items-center px-4 md:py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="self-start mb-8 rounded-xl bg-white/10 px-4 py-2 text-white hover:bg-white/20 transition"
      >
        ← Back
      </button>

      {/* Music Card */}
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur-2xl mt-16 p-4 md:p-10 shadow-[0_25px_90px_rgba(0,0,0,0.35)]">
        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 md:mb-4 uppercase">
          {music.title}
        </h1>

        {/* Artist */}
        <p className="text-lg text-white/70 mb-2 md:mb-8">
          <span className="text-emerald-300 font-semibold uppercase">
            {music.artist?.username}
          </span>
        </p>

        {/* Audio Player */}
        <div className="rounded-2xl bg-white/10 md:p-6">
          <audio controls className="w-full" src={music.uri} />
        </div>
      </div>
    </div>
  );
};

export default MusicSection;
