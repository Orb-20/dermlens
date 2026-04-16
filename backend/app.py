"""
DermLens — Simple Mock Backend
Run: python app.py
Serves on http://localhost:5000
"""

import os
import json
import random
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

SAMPLE_DIR = os.path.join(os.path.dirname(__file__), "sample-images")

# ── Mock analysis data per image ──────────────────────────────────────────────
MOCK_DATA = {
    "o1": {
        "severity": {"label": "Mild",     "index": 1, "confidence": 0.82, "color": "#eab308"},
        "lesions":  {"total": 8,  "comedonal": 5, "inflammatory": 3, "nodular": 0},
        "zones":    {"forehead": {"lesions": 3, "status": "Mild"}, "left_cheek": {"lesions": 2, "status": "Mild"},
                     "right_cheek": {"lesions": 1, "status": "Clear"}, "nose": {"lesions": 1, "status": "Mild"},
                     "chin": {"lesions": 1, "status": "Mild"}, "jawline": {"lesions": 0, "status": "Clear"}},
        "dark_spots": {"count": 2, "coverage_percent": 2.1, "severity": "Mild"},
        "fitzpatrick": {"type": 1, "label": "Type I", "hex": "#FDDBB4"},
        "routine": {
            "am": ["Gentle foaming cleanser", "Niacinamide 5% toner", "Oil-free SPF 30"],
            "pm": ["Micellar water", "BHA exfoliant 2%", "Ceramide moisturizer"]
        }
    },
    "o2": {
        "severity": {"label": "Moderate", "index": 2, "confidence": 0.77, "color": "#f97316"},
        "lesions":  {"total": 17, "comedonal": 10, "inflammatory": 7, "nodular": 0},
        "zones":    {"forehead": {"lesions": 6, "status": "Affected"}, "left_cheek": {"lesions": 5, "status": "Affected"},
                     "right_cheek": {"lesions": 3, "status": "Mild"}, "nose": {"lesions": 1, "status": "Mild"},
                     "chin": {"lesions": 2, "status": "Mild"}, "jawline": {"lesions": 0, "status": "Clear"}},
        "dark_spots": {"count": 5, "coverage_percent": 5.8, "severity": "Moderate"},
        "fitzpatrick": {"type": 2, "label": "Type II", "hex": "#F5C99B"},
        "routine": {
            "am": ["Salicylic acid cleanser 1%", "Azelaic acid 10% serum", "Lightweight moisturizer", "Mineral SPF 50"],
            "pm": ["Double cleanse", "Retinol 0.05% (2x/week)", "Niacinamide 10%", "Barrier repair cream"]
        }
    },
    "o3": {
        "severity": {"label": "Moderate", "index": 2, "confidence": 0.71, "color": "#f97316"},
        "lesions":  {"total": 27, "comedonal": 15, "inflammatory": 12, "nodular": 0},
        "zones":    {"forehead": {"lesions": 9, "status": "Affected"}, "left_cheek": {"lesions": 7, "status": "Affected"},
                     "right_cheek": {"lesions": 6, "status": "Affected"}, "nose": {"lesions": 2, "status": "Mild"},
                     "chin": {"lesions": 3, "status": "Mild"}, "jawline": {"lesions": 0, "status": "Clear"}},
        "dark_spots": {"count": 6, "coverage_percent": 7.2, "severity": "Moderate"},
        "fitzpatrick": {"type": 3, "label": "Type III", "hex": "#E8A87C"},
        "routine": {
            "am": ["Benzoyl peroxide 2.5% wash", "Vitamin C 15% serum", "Oil-free gel moisturizer", "SPF 50 fluid"],
            "pm": ["Oil cleanser + foam", "Adapalene 0.1%", "Centella asiatica serum", "Sleeping mask"]
        }
    },
    "o4": {
        "severity": {"label": "Mild",     "index": 1, "confidence": 0.88, "color": "#eab308"},
        "lesions":  {"total": 6,  "comedonal": 4, "inflammatory": 2, "nodular": 0},
        "zones":    {"forehead": {"lesions": 2, "status": "Mild"}, "left_cheek": {"lesions": 1, "status": "Mild"},
                     "right_cheek": {"lesions": 2, "status": "Mild"}, "nose": {"lesions": 1, "status": "Mild"},
                     "chin": {"lesions": 0, "status": "Clear"}, "jawline": {"lesions": 0, "status": "Clear"}},
        "dark_spots": {"count": 3, "coverage_percent": 3.4, "severity": "Mild"},
        "fitzpatrick": {"type": 4, "label": "Type IV", "hex": "#C68C5A"},
        "routine": {
            "am": ["Gentle pH-balanced cleanser", "Alpha-arbutin 2%", "Hyaluronic acid", "SPF 30+"],
            "pm": ["Micellar water", "Glycolic acid 5% toner", "Retinol starter 0.025%", "Rich night cream"]
        }
    },
    "o5": {
        "severity": {"label": "Severe",   "index": 3, "confidence": 0.79, "color": "#ef4444"},
        "lesions":  {"total": 33, "comedonal": 18, "inflammatory": 11, "nodular": 4},
        "zones":    {"forehead": {"lesions": 10, "status": "Affected"}, "left_cheek": {"lesions": 9, "status": "Affected"},
                     "right_cheek": {"lesions": 7, "status": "Affected"}, "nose": {"lesions": 3, "status": "Mild"},
                     "chin": {"lesions": 4, "status": "Affected"}, "jawline": {"lesions": 0, "status": "Clear"}},
        "dark_spots": {"count": 8, "coverage_percent": 11.5, "severity": "Significant"},
        "fitzpatrick": {"type": 5, "label": "Type V", "hex": "#9A5C38"},
        "routine": {
            "am": ["Benzoyl peroxide 5% spot wash", "Niacinamide + zinc serum", "Non-comedogenic SPF 50"],
            "pm": ["Gentle cleanse", "Adapalene 0.3%", "Centella + cica repair", "Occlusive barrier balm"]
        }
    },
}

def get_mock_key(filename: str) -> str:
    """Map any uploaded filename to a mock data key."""
    name = os.path.splitext(filename)[0].lower()
    for key in MOCK_DATA:
        if key in name:
            return key
    # Cycle through mock data for unknown images
    keys = list(MOCK_DATA.keys())
    h = sum(ord(c) for c in name)
    return keys[h % len(keys)]

def get_result_image(mock_key: str) -> str:
    """Return result image filename for a given mock key."""
    mapping = {"o1":"o11.jpg","o2":"o21.jpg","o3":"o31.jpg","o4":"o41.jpg","o5":"o51.jpg"}
    return mapping.get(mock_key, "o11.jpg")


@app.route("/api/analyze", methods=["POST"])
def analyze():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    mock_key = get_mock_key(file.filename)
    data = MOCK_DATA[mock_key]
    result_img = get_result_image(mock_key)

    return jsonify({
        "scan_id":        f"SCAN-{mock_key.upper()}-{random.randint(1000,9999)}",
        "result_image":   f"/sample-images/{result_img}",
        "severity":       data["severity"],
        "lesions":        data["lesions"],
        "zones":          data["zones"],
        "dark_spots":     data["dark_spots"],
        "fitzpatrick":    data["fitzpatrick"],
        "routine":        data["routine"],
        "disclaimer":     "DermLens is a skin health awareness tool, not a medical device.",
    })


@app.route("/sample-images/<path:filename>")
def serve_image(filename):
    return send_from_directory(SAMPLE_DIR, filename)


@app.route("/api/history")
def history():
    return jsonify([])


@app.route("/")
def index():
    return "DermLens API running. Use POST /api/analyze to analyze an image."


if __name__ == "__main__":
    print("🌿 DermLens backend running on http://localhost:5000")
    print(f"   Sample images: {SAMPLE_DIR}")
    app.run(debug=True, port=5000)
