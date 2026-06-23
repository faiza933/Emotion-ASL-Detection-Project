import cv2
import base64
import requests
import json
import numpy as np

API_URL = "http://localhost:5000/predict-sign"

def encode_frame_to_base64(frame):
    _, buffer = cv2.imencode('.jpg', frame)
    return base64.b64encode(buffer).decode('utf-8')

def decode_base64_image(base64_str):
    img_bytes = base64.b64decode(base64_str)
    np_arr = np.frombuffer(img_bytes, np.uint8)
    return cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("Error: Webcam tidak terdeteksi.")
    exit()

while True:
    ret, frame = cap.read()
    if not ret:
        print("Gagal membaca frame")
        break

    base64_image = encode_frame_to_base64(frame)

    try:
        response = requests.post(
            API_URL,
            headers={"Content-Type": "application/json"},
            data=json.dumps({"image": base64_image})
        )

        if response.status_code == 200:
            data = response.json()
            if "image" in data:
                result_frame = decode_base64_image(data["image"])
                predictions = data.get("predictions", [])
                if predictions:
                    label = predictions[0]["sign"]
                    cv2.putText(result_frame, f"Sign: {label}", (10, 430),
                                cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)

                cv2.imshow("Sign Detection", result_frame)
            else:
                print("⚠️ Tidak ada data image dari server.")
        else:
            print("❌ Gagal prediksi:", response.text)

    except Exception as e:
        print("❌ Error:", e)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
