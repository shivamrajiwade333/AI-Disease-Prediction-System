from flask import Flask, render_template, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

# Load ML files
model = pickle.load(open("disease_model.pkl", "rb"))
encoder = pickle.load(open("encoder.pkl", "rb"))
symptom_dict = pickle.load(open("symptom_dict.pkl", "rb"))

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    selected_symptoms = data.get("symptoms", [])

    input_data = np.zeros(len(symptom_dict))

    for symptom in selected_symptoms:
        symptom = symptom.lower().strip().replace("_", " ")

        if symptom in symptom_dict:
            input_data[symptom_dict[symptom]] = 1

    probs = model.predict_proba([input_data])[0]

    top3_idx = np.argsort(probs)[-3:][::-1]

    top3 = []

    for idx in top3_idx:
        disease = encoder.inverse_transform([idx])[0]

        top3.append({
            "disease": disease,
            "probability": round(probs[idx] * 100, 2)
        })

    return jsonify({
        "top3": top3
    })

if __name__ == "__main__":
    app.run(debug=True)