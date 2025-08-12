"use client";
import React, { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BlogDataContext } from "@/Context/Blogs.context";
import Image from "next/image";
import dynamic from "next/dynamic";
import NoSSRWrapper from "./NoSSRWrapper";
import { AiFillFolderOpen } from "react-icons/ai";
import { TfiReload } from "react-icons/tfi";
import { ImCloudUpload } from "react-icons/im";

// Dynamically import JoditReact with SSR disabled
const JoditReact = dynamic(() => import("jodit-react"), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});


const UploadBlogs = ({ setADD }) => {
  const { PostBlogData, GetBlogData } = useContext(BlogDataContext);

  const [title, setTitle] = useState("");
  const [imageShow, setImageShow] = useState(null);
  const [thumbnail, setThumbnail] = useState("");
  const [description, setDescription] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [showOnFront, setShowOnFront] = useState(false);

  const [loading,setLoading] = useState(false);
  useEffect(() => {
    GetBlogData();
  }, []);

  useEffect(()=>{
    console.log("Image Upload : ",imageShow)
  },[imageShow]);

  const router = useRouter();


 const handleImageChange = async(e) => {
  setLoading(true);
  const imageData = e?.target?.files[0];
  if (!imageData) return;

  // const tempFileData = URL.createObjectURL(imageData);
  // setImageShow(tempFileData);

  try {
      let fileName = Date.now() ;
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
      console.log("Image UPload Response S3: ",response?.url);

      const imageUrl = `https://${process.env.NEXT_PUBLIC_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_REGION}.amazonaws.com/${key}`;
      console.log("Upload Image URL : ",imageUrl);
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
    const finalTitle = title.toLowerCase().trim().replace(/\s+/g, '_');

    PostBlogData(finalTitle, thumbnail, showOnFront, description, metaTitle, metaDescription);
    setADD(false);
  };

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50 p-4 overflow-y-scroll overflow-x-hidden">
      <div className="bg-white w-full max-w-3xl p-6 rounded-lg shadow-lg overflow-y-auto max-h-[90vh]">
        <div className="flex justify-end">
          <button
            onClick={() => setADD(false)}
            className="text-gray-500 hover:text-red-500 transition"
          >
            ✖
          </button>
        </div>

        <h2 className="text-2xl font-semibold text-center mb-4">Upload Blog</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Enter Blog Title"
            type="text"
            name="heading"
            id="heading"
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring focus:ring-blue-200"
          />

          {/* Image Upload */}
          <div className="buttonsContainer w-[100%] h-[15rem] flex gap-[1rem] border-[2px] border-dashed border-[#38bdf8]/50 rounded-[.7rem] relative">
            {/* Image Input */}
            {!imageShow && !loading && <><label htmlFor="avatar_Image" className="input w-[100%]  text-[#fff] flex flex-col justify-center items-center transition-all duration-300 ease-in-out hover:scale-[.99] cursor-pointer ">
              <AiFillFolderOpen className="text-[2rem] text-[#c1c1c1]"/>
              <p className="text-[1rem] text-[#c1c1c1]">Upload Image</p>
            </label>
            <input type="file"
              accept='image/*'
              name="avatar_Image"
              id="avatar_Image"
              style={{ display: "none" }}
              onChange={handleImageChange}
            /></>}
            {/* Image Input */}
            {imageShow && !loading && <><label htmlFor="avatar_Image" className="input w-[3rem] h-[3rem] absolute top-[-.5rem] right-[-.5rem] rounded-[50%]  text-[#fff] flex flex-col justify-center items-center transition-all duration-300 ease-in-out hover:scale-[.99] cursor-pointer z-[20] bg-[#38bdf8] ">
              <TfiReload className="text-[1.2rem] text-[#ffffff]"/>
            </label>
            <input type="file"
              accept='image/*'
              name="avatar_Image"
              id="avatar_Image"
              style={{ display: "none" }}
              onChange={handleImageChange}
              
            /></>}

            {imageShow && !loading && (
            <div className="flex justify-center w-[100%] h-[100%]">
              <Image src={imageShow} width={100} height={100} alt="Preview" className="rounded-[.7rem] w-[100%] h-[100%] object-center" />
            </div>)}

            {loading && !imageShow && <div className="loadingContainer w-[100%] h-[100%] flex justify-center items-center input flex-col">
              <ImCloudUpload className="text-[2rem] text-[#c1c1c1]"/>
              <p className="text-[#c1c1c1] mt-[1rem]">Uploading...</p>
            </div>}

          </div>

          <input
            placeholder="Enter Meta Title"
            type="text"
            name="metaTitle"
            id="metaTitle"
            onChange={(e) => setMetaTitle(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring focus:ring-blue-200"
          />

          <input
            placeholder="Enter Meta Description"
            type="text"
            name="metaDescription"
            id="metaDescription"
            onChange={(e) => setMetaDescription(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring focus:ring-blue-200"
          />

          <NoSSRWrapper>
            <JoditReact
              onChange={(content) => setDescription(content)}
              defaultValue={description}
              config={{
                askBeforePasteHTML: false,
                askBeforePasteFromWord: false,
                enableDragAndDropFileToEditor: false,
                uploader: {
                  insertImageAsBase64URI: true,
                },
              }}
            />
          </NoSSRWrapper>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="show_on_front"
              id="show_on_front"
              onChange={(e) => setShowOnFront(e.target.checked)}
              className="w-5 h-5"
            />
            <label htmlFor="show_on_front" className="text-gray-700">
              Show on Front
            </label>
          </div>

          <div className="flex justify-center">
            <button
            disabled={loading}
              type="submit"
              className={`bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition w-full md:w-1/2 disabled:bg-[#c1c1c1] disabled:text-[#ffffff] ${loading ? "cursor-not-allowed": "cursor-pointer"}`}>
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadBlogs;
