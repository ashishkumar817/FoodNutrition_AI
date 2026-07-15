import { useState } from "react";
import { FaCloudUploadAlt, FaImage } from "react-icons/fa";
import api from "../../services/api";
import Card from "../common/Card";
import Button from "../common/Button";

export default function UploadCard({ setPrediction }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
    if (!image) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);

      const response = await api.post("/predict", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setPrediction(response.data);
    } catch (err) {
      console.error(err);
      alert("Prediction Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Upload Food Image">

      <label className="block cursor-pointer">

        <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50/50 hover:bg-slate-100/30 rounded-2xl p-6 transition duration-200">

          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="rounded-xl w-full h-64 object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-64">

              <FaCloudUploadAlt
                size={70}
                className="text-blue-500 animate-bounce"
              />

              <h3 className="text-slate-700 text-xl mt-4 font-semibold">
                Drag & Drop
              </h3>

              <p className="text-slate-500 mt-2">
                or click to browse
              </p>

            </div>
          )}

        </div>

        <input
          type="file"
          accept="image/*"
          hidden
          onChange={handleImage}
        />

      </label>

      <div className="mt-6">

        <Button
          onClick={uploadImage}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "🤖 Analyze Food"}
        </Button>

      </div>

      <div className="mt-6 flex items-center gap-2 text-slate-500 font-medium text-sm">

        <FaImage className="text-blue-500" />

        <span>Supported: JPG, PNG, JPEG</span>

      </div>

    </Card>
  );
}