🎵 MelodyAI – AI Music Generator

Turn your words into music with Artificial Intelligence.

MelodyAI is an AI-powered music generation web application that transforms text descriptions into instrumental music using Meta’s MusicGen model.

✨ Features

* 🎼 Generate music from text prompts.
* 🤖 AI-powered music generation using MusicGen.
* 🎧 Listen to generated music directly in the browser.
* ⬇️ Download generated music in WAV format.
* 🕘 Recent music generation history.
* 💡 Ready-made prompt suggestions.
* 🌌 Modern dark galaxy-themed interface.
* 📱 Responsive design for mobile and desktop.

🛠️ Technologies Used

* Python
* Flask
* Meta MusicGen
* Hugging Face Transformers
* PyTorch
* HTML5
* CSS3
* JavaScript

📂 Project Structure

AIMusicGenerator/
│
├── app.py
├── music_generator.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── generated_music/
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

⚙️ Installation and Setup

1. Clone the repository

git clone https://github.com/YOUR-USERNAME/MelodyAI.git
cd MelodyAI

2. Create a virtual environment

py -3.11 -m venv .venv

3. Activate the environment

Windows PowerShell:

.\.venv\Scripts\Activate.ps1

4. Install dependencies

pip install -r requirements.txt

5. Run the application

python app.py

Open your browser and visit:

http://127.0.0.1:5000/

Note: The MusicGen model downloads the first time it is loaded. Model loading and music generation can take several minutes on a CPU.

🎹 How It Works

1. Enter a description of the music you want.
2. Click the Generate Music button.
3. MelodyAI processes your prompt using MusicGen.
4. The generated music is saved as a WAV file.
5. Listen to or download your generated music.

👨‍💻 Developed By

Manikantha Revankar

Developer | AI Enthusiast

Internship: CodeAlpha 

🙏 Acknowledgements

* Meta AI – MusicGen
* Hugging Face – Transformers
* Flask – Web Framework

⸻

⭐ If you like this project, consider giving the repository a star!

MelodyAI – Imagine It. Describe It. Hear It.