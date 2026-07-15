import numpy as np

classes = np.load("model/Food101_Classes.npy", allow_pickle=True)

print("Number of classes:", len(classes))
print("Pizza index:", np.where(classes == "pizza"))
print("Macarons index:", np.where(classes == "macarons"))
print("First 20 classes:", classes[:20])