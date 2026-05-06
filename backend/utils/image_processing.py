import numpy as np
from PIL import Image
import io
import base64
import cv2

def preprocess_image(image_data):
    """
    Expects image_data to be a flat 1D array of length 784 (28x28), or
    a 2D array of (28, 28) representing the pixel values heavily weighted 0-255 or 0-1.
    """
    arr = np.array(image_data, dtype=np.float32)
    
    if arr.size == 784:
        arr = arr.reshape((28, 28))
    elif arr.shape == (28, 28):
        pass
    else:
        raise ValueError("Image data must be able to shape to 28x28")
        
    if np.max(arr) > 1.0:
        arr = arr / 255.0
        
    return arr.reshape((1, 28, 28))

def preprocess_image_upload(base64_string):
    """
    Takes a base64 encoded image, crops the digit using OpenCV contours, resizes to 28x28, 
    converts to grayscale, and normalizes it for the CNN model.
    """
    if "base64," in base64_string:
        base64_string = base64_string.split("base64,")[1]
    
    image_data = base64.b64decode(base64_string)
    nparr = np.frombuffer(image_data, np.uint8)
    
    # Read as grayscale immediately
    img = cv2.imdecode(nparr, cv2.IMREAD_GRAYSCALE)
    if img is None:
        raise ValueError("Failed to decode image payload.")

    # 1. Reduce camera noise
    blurred = cv2.GaussianBlur(img, (5, 5), 0)
    
    # 2. Adaptive thresholding: converts varying lighting into solid black/white.
    # THRESH_BINARY_INV means the dark ink becomes white (255) and the white paper becomes black (0).
    thresh = cv2.adaptiveThreshold(blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                   cv2.THRESH_BINARY_INV, 11, 2)
                                   
    # 3. Find the digit via contours based on the white trace.
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    if contours:
        # Grab largest contour (likely the digit)
        c = max(contours, key=cv2.contourArea)
        x, y, w, h = cv2.boundingRect(c)
        
        # Give the bounding box some breathing room (20% padding)
        padding = int(max(w, h) * 0.20)
        x = max(0, x - padding)
        y = max(0, y - padding)
        w = min(img.shape[1] - x, w + 2*padding)
        h = min(img.shape[0] - y, h + 2*padding)
        
        # Crop the thresholded clean digit
        digit_crop = thresh[y:y+h, x:x+w]
        
        # Plop it exactly in the center of a square black container
        size = max(w, h)
        square_img = np.zeros((size, size), dtype=np.uint8)
        
        x_offset = (size - w) // 2
        y_offset = (size - h) // 2
        square_img[y_offset:y_offset+h, x_offset:x_offset+w] = digit_crop
        
        img = square_img
    else:
        # Fallback if the threshold fails to identify contour shapes
        if np.mean(img) > 127:
            img = 255 - img
            
    # Resize the square tightly into the 28x28 expectation using area interpolation.
    img = cv2.resize(img, (28, 28), interpolation=cv2.INTER_AREA)

    arr = np.array(img, dtype=np.float32)
    # Normalize 0.0 - 1.0 mapping
    arr = arr / 255.0
    
    return arr.reshape((1, 28, 28))
