
import React, { useRef, useState } from "react";
import {
  Flame, Upload, WandSparkles, Scissors,
  Captions, Music2, ZoomIn, Download,
  Video, Zap, Globe, Settings, Play,
  CheckCircle2
} from "lucide-react";

export default function App() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [videoURL, setVideoURL] = useState("");
  const [language, setLanguage] = useState("Auto Detect");
  const [quality, setQuality] = useState("1080p");
  const [style, setStyle] = useState("MrBeast Inspired");
  const [status, setStatus] = useState("Ready for your video");

  function selectVideo(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith("video/")) {
      setStatus("Please select a valid video.");
      return;
    }

    if (videoURL) URL.revokeObjectURL(videoURL);

    setFile(selected);
    setVideoURL(URL.createObjectURL(selected));
    setStatus("Video uploaded and ready.");
  }

  function startEditing() {
    if (!file) {
      setStatus("Please upload a video first.");
      return;
    }

    setStatus(
      "Video selected. AI processing server must be connected to edit and export your video."
    );
  }

  function removeVideo() {
    if (videoURL) URL.revokeObjectURL(videoURL);
    setFile(null);
    setVideoURL("");
    setStatus("Ready for your video");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><Flame /></div>
          <div>ND <span>FIRE</span></div>
        </div>
        <div className="top-status">
          <span className="online-dot"></span>
          AI VIDEO STUDIO
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="eyebrow">
            <WandSparkles size={15} /> NEXT GENERATION VIDEO EDITING
          </div>
          <h1>YOUR VIDEO.<br /><span>OUR AI MAGIC.</span></h1>
          <p>
            Upload once. Let AI plan your editing workflow.
            Create powerful videos with ND FIRE.
          </p>
        </section>

        <section className="editor-grid">
          <div className="main-panel">
            <div className="section-heading">
              <div>
                <h2>Video Workspace</h2>
                <p>Start with your original video</p>
              </div>
              <Video color="#ff7419" />
            </div>

            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              hidden
              onChange={selectVideo}
            />

            {!videoURL ? (
              <div
                className="upload-zone"
                onClick={() => inputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === "Enter") inputRef.current?.click();
                }}
              >
                <div className="upload-icon"><Upload size={30} /></div>
                <h3>Upload your video</h3>
                <p>Tap here to select a video from your device</p>
                <span className="format-label">MP4 · MOV · WEBM</span>
                <button className="secondary-btn">
                  <Upload size={16} /> SELECT VIDEO
                </button>
              </div>
            ) : (
              <div className="video-area">
                <video src={videoURL} controls playsInline />
                <div className="video-info">
                  <span>{file?.name}</span>
                  <span>
                    {(file.size / 1048576).toFixed(1)} MB
                  </span>
                </div>
                <button className="remove-btn" onClick={removeVideo}>
                  Remove video
                </button>
              </div>
            )}

            <div className="status-box">
              <span className="online-dot"></span>
              {status}
            </div>

            <button className="auto-button" onClick={startEditing}>
              <WandSparkles size={20} />
              AUTO EDIT WITH AI
              <Zap size={18} />
            </button>

            <p className="small-note">
              AI rendering will become available after connecting the
              backend processing engine.
            </p>
          </div>

          <aside className="settings-panel">
            <div className="section-heading">
              <div>
                <h2>AI Settings</h2>
                <p>Choose your editing preferences</p>
              </div>
              <Settings color="#ff7419" />
            </div>

            <label>EDITING STYLE</label>
            <select value={style} onChange={e => setStyle(e.target.value)}>
              <option>MrBeast Inspired</option>
              <option>Cinematic</option>
              <option>Documentary</option>
              <option>Social Media</option>
            </select>

            <label>SUBTITLE LANGUAGE</label>
            <select value={language} onChange={e => setLanguage(e.target.value)}>
              <option>Auto Detect</option>
              <option>Amharic</option>
              <option>Afaan Oromo</option>
              <option>English</option>
            </select>

            <label>EXPORT QUALITY</label>
            <select value={quality} onChange={e => setQuality(e.target.value)}>
              <option>720p</option>
              <option>1080p</option>
              <option>4K</option>
            </select>

            <div className="settings-note">
              <CheckCircle2 size={17} />
              <span>AI will use these preferences when the editing engine is connected.</span>
            </div>
          </aside>
        </section>

        <section className="features-section">
          <div className="section-title">
            <span>POWERED BY AI</span>
            <h2>Everything your video needs.</h2>
          </div>

          <div className="feature-grid">
            <Feature icon={<Scissors />} title="SMART CUT" text="Find pauses and unnecessary sections." />
            <Feature icon={<ZoomIn />} title="DYNAMIC ZOOM" text="Highlight important moments." />
            <Feature icon={<Captions />} title="AI CAPTIONS" text="Create subtitles in supported languages." />
            <Feature icon={<Music2 />} title="SOUND DESIGN" text="Add suitable music and sound effects." />
            <Feature icon={<Zap />} title="FAST PACING" text="Plan engaging cuts and transitions." />
            <Feature icon={<Download />} title="MP4 EXPORT" text="Download the finished video." />
          </div>
        </section>
      </main>

      <footer>
        <div className="brand"><Flame color="#ff7419" /> ND <span>FIRE</span></div>
        <p>AI VIDEO EDITOR · BUILT FOR CREATORS</p>
      </footer>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
