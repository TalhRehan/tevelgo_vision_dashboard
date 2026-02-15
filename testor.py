import cv2
import numpy as np
from scipy.spatial.distance import cosine
from insightface.app import FaceAnalysis
import onnxruntime
# <<<--- EDIT YOUR IMAGE PATHS HERE --- >>>
authorized_img_path = "IMG_3782.jpg"
target_img_path = "IMG_3742.jpg"
# <<<--- ---------------------------- --->>>

def get_face_embedding(img_path, app):
    img = cv2.imread(img_path)
    if img is None:
        print(f"Error: Unable to load image: {img_path}")
        return None
    faces = app.get(img)
    if not faces:
        print(f"No face detected in {img_path}")
        return None
    # Use the largest face if multiple
    face = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
    return face.embedding

def match_faces(emb1, emb2, threshold=0.6):
    dist = cosine(emb1, emb2)
    print(f"Cosine distance between faces: {dist:.4f}")
    return dist < threshold

if __name__ == '__main__':
    # Initialize InsightFace
    app = FaceAnalysis(name='buffalo_l')
    app.prepare(ctx_id=0, det_size=(640, 640))  # ctx_id=-1 for CPU

    print("Extracting embedding for authorized person...")
    emb_auth = get_face_embedding(authorized_img_path, app)
    if emb_auth is None:
        exit(1)

    print("Extracting embedding for target image...")
    emb_target = get_face_embedding(target_img_path, app)
    if emb_target is None:
        exit(1)

    print("Comparing faces...")
    if match_faces(emb_auth, emb_target):
        print("\nResult: AUTHORIZED (Faces Match!)")
    else:
        print("\nResult: NOT AUTHORIZED (Faces Do Not Match)")
