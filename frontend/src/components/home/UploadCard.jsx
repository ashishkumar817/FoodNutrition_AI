import { useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

function UploadCard() {

  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (

    <div className="flex justify-center mt-12">

      <div className="bg-slate-800 rounded-3xl p-8 w-[500px] shadow-xl">

        <div className="border-2 border-dashed border-gray-500 rounded-2xl p-10 text-center">

          <FaCloudUploadAlt className="text-6xl mx-auto text-orange-500" />

          <p className="mt-5 text-gray-300">

            Upload Food Image

          </p>

          <input
            type="file"
            className="mt-5"
            accept="image/*"
            onChange={handleImage}
          />

        </div>

        {image && (

          <img
            src={image}
            alt="Preview"
            className="mt-6 rounded-xl w-full h-72 object-cover"
          />

        )}

        <button
          className="mt-8 w-full bg-orange-500 hover:bg-orange-600 transition rounded-xl py-3 text-xl font-semibold"
        >
          Analyze Food
        </button>

      </div>

    </div>

  );

}

export default UploadCard;