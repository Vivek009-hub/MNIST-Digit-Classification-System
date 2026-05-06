import os
import tensorflow as tf
from flask import Flask, request, jsonify
from flask_cors import CORS
from utils.image_processing import preprocess_image, preprocess_image_upload
import numpy as np

app = Flask(__name__)
CORS(app)

MODEL_PATH = 'model.h5'

def build_and_train_model():
    print("Model not found. Downloading MNIST dataset and training a new model...")
    mnist = tf.keras.datasets.mnist
    (x_train, y_train), (x_test, y_test) = mnist.load_data()
    x_train, x_test = x_train / 255.0, x_test / 255.0

    model = tf.keras.models.Sequential([
        tf.keras.layers.Reshape((28, 28, 1), input_shape=(28, 28)),
        tf.keras.layers.Conv2D(32, kernel_size=(3, 3), activation='relu'),
        tf.keras.layers.MaxPooling2D(pool_size=(2, 2)),
        tf.keras.layers.Conv2D(64, kernel_size=(3, 3), activation='relu'),
        tf.keras.layers.MaxPooling2D(pool_size=(2, 2)),
        tf.keras.layers.Flatten(),
        tf.keras.layers.Dropout(0.5),
        tf.keras.layers.Dense(128, activation='relu'),
        tf.keras.layers.Dropout(0.5),
        tf.keras.layers.Dense(10, activation='softmax')
    ])

    model.compile(optimizer='adam',
                  loss='sparse_categorical_crossentropy',
                  metrics=['accuracy'])

    print("Training model...")
    model.fit(x_train, y_train, epochs=5, validation_data=(x_test, y_test))
    model.save(MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")
    return model

if os.path.exists(MODEL_PATH):
    print(f"Loading existing model from {MODEL_PATH}")
    model = tf.keras.models.load_model(MODEL_PATH)
else:
    model = build_and_train_model()

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        if not data:
             return jsonify({'error': 'No data provided'}), 400

        if 'image' in data:
            image_data = data['image']
            processed_image = preprocess_image(image_data)
        elif 'upload' in data:
            base64_string = data['upload']
            processed_image = preprocess_image_upload(base64_string)
        else:
            return jsonify({'error': 'No image data provided'}), 400
        
        # Predict
        predictions = model.predict(processed_image)
        predicted_digit = int(np.argmax(predictions))
        confidence = float(np.max(predictions)) * 100
        
        # Get top 3 predictions
        top_3_indices = np.argsort(predictions[0])[-3:][::-1]
        top_3 = [{'digit': int(i), 'confidence': float(predictions[0][i]) * 100} for i in top_3_indices]
        
        return jsonify({
            'digit': predicted_digit,
            'confidence': confidence,
            'top_3': top_3
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
