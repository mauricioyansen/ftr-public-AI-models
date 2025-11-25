import { pipeline } from "@huggingface/transformers";

export class ImageCaptioner {
  static captioner = null;

  static async getCaptioner() {
    console.log("Returning captioner...");

    if (this.captioner === null) {
      console.log("Loading captioner...");
      this.captioner = await pipeline(
        "image-to-text",
        "Xenova/vit-gpt2-image-captioning",
        { dtype: "q8" }
      );
      console.log("Captioner loaded...");
    }
    return this.captioner;
  }

  static async generateCaption(imgSrc) {
    return this.getCaptioner().then((captioner) =>
      captioner(imgSrc, { do_sample: true })
    );
  }
}
