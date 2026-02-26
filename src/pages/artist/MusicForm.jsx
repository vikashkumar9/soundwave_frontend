import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import Spinner from "../../components/Spinner";

const MusicForm = ({ getmusic }) => {
  const [formData, setFormData] = useState({
    title: "",

    uri: null,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "uri") {
      setFormData({ ...formData, uri: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      const data = new FormData();
      data.append("title", formData.title);

      data.append("uri", formData.uri);

      console.log("Form Submitted", formData);

      const response = await axios.post(
        "http://localhost:3000/api/music",
        data,
        { withCredentials: true },
      );
      getmusic();
      toast.success(response.data.message);
      setLoading(false);
    } catch (err) {
      toast.error(err.response?.data?.message);
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md rounded-[2.25rem] border border-white/35 bg-white/10 p-8 shadow-[0_25px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">
            Profile Image
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/70">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <input
              type="file"
              name="uri"
              accept="audio/*"
              onChange={handleChange}
              className="w-full cursor-pointer rounded-2xl border border-white/25 bg-white/10 py-2 pl-10 pr-2 text-sm text-white/80 shadow-[0_14px_40px_rgba(0,0,0,0.25)] file:mr-3 file:rounded-xl file:border-0 file:bg-emerald-400/90 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-emerald-950 hover:file:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-200/30"
            />
          </div>
        </div>

        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">
            Title
          </label>
          <div className="flex items-center gap-3 border-b border-white/40 focus-within:border-emerald-200">
            <input
              type="text"
              name="title"
              placeholder="Enter Title"
              onChange={handleChange}
              required
              className="w-full bg-transparent py-2 text-white placeholder:text-white/40 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-white py-3 font-semibold text-emerald-800 shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition duration-300 hover:bg-white/90 focus:outline-none focus:ring-4 focus:ring-emerald-200/30"
        >
          {loading ? <Spinner /> : "Create Music"}
        </button>
      </form>
    </div>
  );
};

export default MusicForm;
