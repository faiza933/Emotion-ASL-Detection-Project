from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
import numpy as np
import cv2
import base64

app = Flask(__name__)
CORS(app)

# Load model .h5
model = load_model("emotion_model/emotion_cnn.h5")
emotion_labels = ['Angry', 'Disgust', 'Fear', 'Happy', 'Neutral', 'Sad', 'Surprise']

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    if "image" not in data:
        return jsonify({"error": "No image data"}), 400

    # Decode base64 → image
    img_data = base64.b64decode(data["image"])
    nparr = np.frombuffer(img_data, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_GRAYSCALE)

    # Resize & normalize
    img = cv2.resize(img, (48, 48)).astype("float32") / 255.0
    img = np.expand_dims(img, axis=(0, -1))  # shape: (1, 48, 48, 1)

    # Predict
    preds = model.predict(img, verbose=0)
    emotion = emotion_labels[np.argmax(preds)]

    return jsonify({"emotion": emotion})

if __name__ == "__main__":
    app.run(debug=True)

