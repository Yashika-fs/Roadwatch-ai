import numpy as np
import cv2
import random
import uuid

class PotholeDetector:
    def __init__(self):
        self.model_loaded = False
        self.load_model()
        self.damage_types = ["Pothole", "Crack", "Surface Wear", "Edge Damage", "Patch Repair"]
        self.severities = ["Low", "Medium", "High", "Critical"]

    def load_model(self):
        # TODO: Implement real model loading here (e.g., YOLO)
        self.model_loaded = True
        pass

    def detect(self, image_bytes: bytes) -> list:
        # Decode image to get dimensions
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise ValueError("Invalid image")
        
        # Dimensions are not strictly needed since we are generating percentages
        # But good to have if we were actually processing
        # height, width = img.shape[:2]
        
        results = []
        # Generate 0 to 5 random damages
        num_damages = random.randint(0, 5)
        for _ in range(num_damages):
            # Generate percentage coordinates (0 to 100)
            x_percent = round(random.uniform(5.0, 85.0), 2)
            y_percent = round(random.uniform(5.0, 85.0), 2)
            width_percent = round(random.uniform(5.0, 20.0), 2)
            height_percent = round(random.uniform(5.0, 20.0), 2)
            
            # Ensure they don't exceed 100
            if x_percent + width_percent > 100:
                width_percent = 100 - x_percent
            if y_percent + height_percent > 100:
                height_percent = 100 - y_percent
                
            confidence = round(random.uniform(60.0, 99.0), 2)
            damage_type = random.choice(self.damage_types)
            severity = random.choice(self.severities)
            box_id = str(uuid.uuid4())
            
            results.append({
                "id": box_id,
                "type": damage_type,
                "x": x_percent,
                "y": y_percent,
                "width": width_percent,
                "height": height_percent,
                "confidence": confidence,
                "severity": severity,
                "notes": ""
            })
            
        return results

pothole_detector = PotholeDetector()
