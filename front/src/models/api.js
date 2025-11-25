import { ImageCaptioner } from "./ImageCaptioner";

export async function generateCaption(imgSrc) {
  //   ImageCaptioner.getCaptioner();
  return ImageCaptioner.generateCaption(imgSrc);
}

export async function translate(captionENG) {
  return fetch("http://localhost:3000/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: captionENG[0]["generated_text"] }),
  }).then((resp) => resp.json());
}

export async function convertToAudio(captionPtBr) {
  return fetch("http://localhost:5000/text_to_audio", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: captionPtBr[0]["translation_text"] }),
  }).then((res) => res.json());
}
