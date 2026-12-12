import os
import torch
import soundfile as sf
import numpy as np

from transformers import (
    AutoProcessor,
    MusicgenForConditionalGeneration
)

MODEL_NAME = "facebook/musicgen-small"

processor = None
model = None


def load_model():
    global processor, model

    if model is None:
        print("Loading MusicGen AI model...")

        processor = AutoProcessor.from_pretrained(MODEL_NAME)

        model = MusicgenForConditionalGeneration.from_pretrained(
            MODEL_NAME
        )

        model.to("cpu")
        model.eval()

        print("MusicGen model loaded successfully!")

    return processor, model


def generate_music(prompt, output_path):

    if not prompt or not prompt.strip():
        raise ValueError("Please enter a music description.")

    processor, model = load_model()

    inputs = processor(
        text=[prompt.strip()],
        padding=True,
        return_tensors="pt"
    )

    with torch.inference_mode():
        audio_values = model.generate(
            **inputs,
            max_new_tokens=256
        )

    audio = audio_values[0].cpu().numpy()

    # Convert audio to the format expected by SoundFile
    if audio.ndim == 2:
        audio = audio.T

    audio = np.clip(audio, -1.0, 1.0)

    sampling_rate = model.config.audio_encoder.sampling_rate

    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    sf.write(
        output_path,
        audio,
        sampling_rate
    )

    return output_path