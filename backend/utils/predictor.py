import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image

print("Loading Model...")

model = tf.keras.models.load_model("model/Food101_Model.keras")

print("Model Loaded Successfully!")

classes = np.load(
    "model/Food101_Classes.npy",
    allow_pickle=True
)

print("Classes Loaded:", len(classes))


def predict(image_path):

    print("\nReading Image...")

    img = image.load_img(
        image_path,
        target_size=(224, 224)
    )

    img = image.img_to_array(img)

    # SAME preprocessing as Google Colab
    img = tf.keras.applications.efficientnet_v2.preprocess_input(img)

    img = np.expand_dims(img, axis=0)

    prediction = model.predict(img, verbose=0)

    prediction = prediction[0]

    index = np.argmax(prediction)

    confidence = float(prediction[index] * 100)

    food = classes[index]

    # Print Top 5 predictions
    print("\n========== TOP 5 ==========")

    top5 = np.argsort(prediction)[-5:][::-1]

    for i in top5:

        print(
            f"{classes[i]:25} {prediction[i]*100:.2f}%"
        )

    print("===========================\n")

    return food, confidence