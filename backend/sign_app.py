# sign_api.py
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import img_to_array
import numpy as np
import cv2
import base64

app = Flask(__name__)
CORS(app)

# Load the trained sign language classification model
model = load_model("sign_model/sign_cnn.h5")
# Define the possible labels/classes your model predicts
SIGN_LABELS = ['A', 'B', 'C']

def decode_base64_image(base64_str):
    img_bytes = base64.b64decode(base64_str)
    np_arr = np.frombuffer(img_bytes, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
    return img

def encode_image_to_base64(image):
    _, buffer = cv2.imencode('.jpg', image)
    return base64.b64encode(buffer).decode('utf-8')

# Define an API endpoint for POST requests to /predict-sign
@app.route('/predict-sign', methods=['POST'])
def predict_sign():
    data = request.get_json()
    if 'image' not in data:
        return jsonify({"error": "No image provided"}), 400

    try:
        frame = decode_base64_image(data['image'])

        # Resize langsung frame berwarna
        roi = cv2.resize(frame, (64, 64))
        roi = roi.astype("float32") / 255.0
        roi = img_to_array(roi)
        roi = np.expand_dims(roi, axis=0)  # shape: (1, 64, 64, 3)
        
        # Predict the sign label from the image
        preds = model.predict(roi, verbose=0)[0]
        sign = SIGN_LABELS[np.argmax(preds)]

        cv2.putText(frame, sign, (10, 40), cv2.FONT_HERSHEY_SIMPLEX, 1.5, (0, 255, 0), 3)

        encoded_result = encode_image_to_base64(frame)
        
        # Return both the prediction label and processed image
        return jsonify({"predictions": [{"sign": sign}], "image": encoded_result})

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
if __name__ == "__main__":
    app.run(debug=True)
