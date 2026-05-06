# DigitAI 🧠

A full-stack web application that recognizes handwritten digits (0–9) using a custom-trained MNIST model. 

## Features

- **Draw & Predict**: Smooth HTML5 Canvas to draw a digit.
- **Image Upload**: Upload a photo of a handwritten digit.
- **Live ML Inference**: Powered by a TensorFlow neural network trained on the MNIST dataset.
- **Top 3 Probabilities**: View a visual confidence ranking of the likeliest predictions.
- **Polished UI**: Modern, responsive React frontend powered by Tailwind CSS.

## Project Structure

- `frontend/` - React (Vite) + Tailwind CSS application.
- `backend/` - Python Flask API & TensorFlow model.

## Prerequisites

- Node.js (v18+)
- Python (3.9+)

## Getting Started

### 1. Start the Backend API
The backend automatically trains a new model (`model.h5`) on first boot if one is not found. This will take a few moments.

```bash
cd backend

# Create and activate a virtual environment (Windows)
python -m venv venv
.\venv\Scripts\activate

# (Mac/Linux)
# python3 -m venv venv
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask App
python app.py
```
The server will run on `http://localhost:5000`.

### 2. Start the Frontend Application
In a separate terminal window:

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Visit the `localhost` URL provided by Vite in your browser to start predicting!
