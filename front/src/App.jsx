import { useEffect, useRef, useState } from "react";
import "./App.css";
import { convertToAudio, generateCaption, translate } from "./models/api";

export function App() {
  const [imgSrc, setImgSrc] = useState(null);
  const [caption, setCaption] = useState("<Caption>");
  const [captionPTBR, setCaptionPTBR] = useState("<Caption BR>");
  const [audioSrc, setAudioSrc] = useState(null);
  const captionAudio = useRef();

  async function addCaption() {
    setCaption("Generating caption...");
    const caption = await generateCaption(imgSrc);
    setCaption(caption[0]["generated_text"]);

    setCaptionPTBR("Translating caption...");
    const captionPTBR = await translate(caption);
    setCaptionPTBR(captionPTBR[0]["translation_text"]);

    const audioEndpoint = await convertToAudio(captionPTBR);
    const audioSrc = "http://localhost:5000" + audioEndpoint[0]["url"];
    setAudioSrc(audioSrc);
  }

  useEffect(() => {
    if (captionAudio.current && audioSrc) {
      captionAudio.current.pause();
      captionAudio.current.load();
      captionAudio.current.play();
    }
  }, [audioSrc]);

  return (
    <>
      <h1>Caption Generator</h1>
      <div className="url-form">
        <input onChange={(e) => setImgSrc(e.target.value)}></input>
        <button onClick={addCaption}>Generate</button>
      </div>
      <div className="captioned-image">
        <img height={200} src={imgSrc} style={{ marginBottom: "10px" }} />
        <span>{caption}</span>
        <span>{captionPTBR}</span>
        <audio controls ref={captionAudio}>
          <source src={audioSrc} />
        </audio>
      </div>
    </>
  );
}
