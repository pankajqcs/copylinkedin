"use client";

import { useContext, useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { BlogDataContext } from "@/Context/Blogs.context";
import { TfiReload } from "react-icons/tfi";
import Image from "next/image";
import { ImCloudUpload } from "react-icons/im";
// import "jodit/build/jodit.min.css";


// Dynamically import JoditReact to prevent SSR issues
const JoditReact = dynamic(() => import("jodit-react"), { ssr: false });

const PopUpBlogUpdate = ({ setUpdateObject, setEdit, updateObject }) => {
  const { GetBlogData, UpdateBlog } = useContext(BlogDataContext);
  const editor = useRef(null);

  const [title, setTitle] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [imageShow, setImageShow] = useState("");
  const [description, setDescription] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [showOnFront, setShowOnFront] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editorLoaded, setEditorLoaded] = useState(false);


  useEffect(() => {
    GetBlogData();
  }, []);

  useEffect(() => {
    if (description != "") {
      console.log("Description: ", description);
    }
  }, [description])

  useEffect(() => {
    setTitle(updateObject.heading || "");
    setDescription(updateObject.description || "");
    setShowOnFront(updateObject.show_on_front || false);
    setThumbnail(updateObject.thumbnail || "");
    setImageShow(updateObject.thumbnail || "")
    setMetaDescription(updateObject.metaDescription || "");
    setMetaTitle(updateObject.metaTitle || "");
    setEditorLoaded(true);

  }, [updateObject]);


  const processImage = (link) => {
    const match = link.match(/file\/d\/(.*)\/view/);
    return match ? `https://lh3.googleusercontent.com/d/${match[1]}=w1000` : link;
  };

  const handleImageChange = async (e) => {
    setLoading(true);
    const imageData = e?.target?.files[0];
    if (!imageData) return;


    try {
      let fileName = Date.now();
      fileName = String(fileName) + imageData.name;
      const res = await fetch(`/api/s3-upload-url?fileName=${fileName}&fileType=${imageData.type}`);
      const { uploadURL, key } = await res.json();

      // Uploading to the temp url
      const response = await fetch(uploadURL, {
        method: 'PUT',
        headers: {
          'Content-Type': imageData.type,
        },
        body: imageData,
      });
      // const tempData = await response.json()
      console.log("Image UPload Response S3: ", response?.url);

      const imageUrl = `https://${process.env.NEXT_PUBLIC_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_REGION}.amazonaws.com/${key}`;
      console.log("Upload Image URL : ", imageUrl);
      setThumbnail(imageUrl); // update your context or state
      setImageShow(imageUrl);
      setLoading(false);
    } catch (error) {
      console.log("Unable to upload Image:", error);
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    UpdateBlog(updateObject.heading, {
      title,
      thumbnail,
      showOnFront,
      description,
      metaTitle,
      metaDescription,
    });

    setUpdateObject({});
    setEdit(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50" onClick={() => setEdit(false)}>
      <div className="bg-white w-[90%] sm:w-[80%] md:w-[60%] lg:w-[40%] max-h-[90vh] overflow-y-auto rounded-lg p-6 shadow-lg relative" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        
        <button
          className="absolute top-3 right-3 px-3 py-1 border border-gray-300 rounded-md hover:bg-red-500 hover:text-white transition"
          onClick={() => setEdit(false)}
        >
          ✖
        </button>

        <h2 className="text-center text-2xl font-semibold mb-4">Update Blog</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Title Input */}
          <input
            placeholder="Enter Blog Title"
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          {/* Image Upload */}
          <div className="buttonsContainer w-[100%] h-[15rem] flex gap-[1rem] border-[2px] border-dashed border-[#38bdf8]/50 rounded-[.7rem] relative">

            {/* Image Input */}
            {imageShow && !loading && <><label htmlFor="avatar_Image" className="input w-[3rem] h-[3rem] absolute top-[-.5rem] right-[-.5rem] rounded-[50%]  text-[#fff] flex flex-col justify-center items-center transition-all duration-300 ease-in-out hover:scale-[.99] cursor-pointer z-[20] bg-[#38bdf8] ">
              <TfiReload className="text-[1.2rem] text-[#ffffff]" />
            </label>
              <input type="file"
                accept='image/*'
                name="avatar_Image"
                id="avatar_Image"
                style={{ display: "none" }}
                onChange={handleImageChange}

              /></>}

            {imageShow !== "" && !loading && (
              <div className="flex justify-center w-[100%] h-[100%]">
                <Image src={imageShow} width={100} height={100} alt="Preview" className="rounded-[.7rem] w-[100%] h-[100%] object-center" />
              </div>)}

            {loading && !imageShow && <div className="loadingContainer w-[100%] h-[100%] flex justify-center items-center input flex-col">
              <ImCloudUpload className="text-[2rem] text-[#c1c1c1]" />
              <p className="text-[#c1c1c1] mt-[1rem]">Uploading...</p>
            </div>}

          </div>

          {/* Meta Title */}
          <input
            placeholder="Enter Meta Title"
            type="text"
            name="metaTitle"
            id="metaTitle"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring focus:ring-blue-200"
          />

          {/* Meta Description */}
          <input
            placeholder="Enter Meta Description"
            type="text"
            name="metaDescription"
            id="metaDescription"
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring focus:ring-blue-200"
          />

          {/* JoditReact Editor */}
          {editorLoaded && (
            <JoditReact
              ref={editor}
              value={description}
              onChange={(content) => setDescription(content)}
              config={{
                readonly: false,
                placeholder: "Start Writing...",
              }}
            />
          )}


          {/* Show on Front Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="show_on_front"
              checked={showOnFront}
              onChange={() => setShowOnFront(!showOnFront)}
            />
            <label htmlFor="show_on_front" className="text-gray-700">
              Show on Front
            </label>
          </div>

          {/* Submit Button */}
          <button type="submit" className="w-full px-4 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700 transition">
            Update
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopUpBlogUpdate;
