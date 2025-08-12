'use client'

import Bold from '@tiptap/extension-bold'
import Italic from '@tiptap/extension-italic'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useEffect, useRef, useState } from 'react'
import { SlOptionsVertical } from "react-icons/sl";
import { FaImages } from "react-icons/fa";
import { FaVideo } from "react-icons/fa";

// Icons
import { FaBold, FaItalic, FaPoll, FaImage } from "react-icons/fa";
import { MdOutlinePermMedia } from "react-icons/md";
import Image from 'next/image'



const TextEditor = ({ setPostCaption, postCaption, setOpenStorage, openStorage, handleFileChange, handleVideoFileChange, cancelData }) => {

  const editorRef = useRef(null);



  // state handle;
  const [highlight, setHighlight] = useState({
    italic: false,
    bold: false,
  })

  let editor = useEditor({
    extensions: [
      StarterKit,
      Bold,
      Italic,

    ],
    content: '',
    onUpdate: ({ editor }) => {
      setPostCaption(editor.getHTML());
    }
  });

  useEffect(() => {
    if (editor) editorRef.current = editor;
  }, [editor]);


  useEffect(() => {
    if (cancelData && editorRef.current) {
      editorRef.current.commands.clearContent();
    }
  }, [cancelData]);




  return <>

    {/* Text Editor */}
    <EditorContent className='w-full h-[13.9rem] bg-white p-2 focus:outline-none focus:border-none focus:ring-2 focus:ring-blue-500 no-scrollbar' editor={editor} />

    {/* toolbar */}
    <div className="bottom-[.5rem] bg-[#ffffff] border w-[100%] h-[2.6rem] px-[.5rem] py-[.5rem] flex items-center justify-between  rounded-[0.31rem] select-none">

      {/* Action Buttons------------ */}
      <div className="actionButtons   flex gap-1 md:gap-[.75rem]">

        {/* storage button */}
        <div className="actionButton w-[1.5rem] h-[1.5rem] flex justify-center items-center cursor-pointer" onClick={() => setOpenStorage(!openStorage)}>
          <Image src={`/newUi/images/createPost/storage.svg`} width={13} height={13} alt={`storage_image`} className={`md:w-[1.5rem] w-[1.2rem] h-[1.2rem] md:h-[1.5rem] `} />
        </div>

        {/* emoji button */}
        <div className="actionButton w-[1.5rem] h-[1.5rem] flex justify-center items-center cursor-pointer">
          <Image src={`/newUi/images/createPost/emoji.svg`} width={13} height={13} alt={`storage_image`} className={`md:w-[1.5rem] w-[1.2rem] h-[1.2rem] md:h-[1.5rem]`} />
        </div>

        {/* hashtag button */}
        <div className="actionButton w-[1.5rem] h-[1.5rem] flex justify-center items-center cursor-pointer">
          <Image src={`/newUi/images/createPost/hashtag.svg`} width={13} height={13} alt={`storage_image`} className={`md:w-[1.5rem] w-[1.2rem] h-[1.2rem] md:h-[1.5rem]`} />
        </div>

        {/* location button */}
        <div className="actionButton w-[1.5rem] h-[1.5rem] flex justify-center items-center cursor-pointer">
          <Image src={`/newUi/images/createPost/location.svg`} width={13} height={13} alt={`storage_image`} className={`md:w-[1.5rem] w-[1.2rem] h-[1.2rem] md:h-[1.5rem]`} />
        </div>

        {/* options button */}
        <div className="actionButton w-[1.5rem] h-[1.5rem] flex justify-center items-center cursor-pointer">
          <SlOptionsVertical className='md:w-[1rem] w-[0.8rem] h-[0.8rem] md:h-[1rem]' />
        </div>

      </div>

      {/* text limit------------ */}
      <div className="textLimit  flex gap-2 md:gap-[1rem]">

        {/* Left Container */}
        <div className='leftContainer flex items-center gap-[0.3rem]'>
          <p className='text-[0.75rem] text-[#cccccc]'>0 / 30</p>
          <Image src={`/newUi/images/createPost/hashtag.svg`} width={18} height={18} alt={`social_icon`} className='w-[1.125rem] border h-[1.125rem]' />
        </div>

        {/* Right Container */}
        <div className='rightContainer flex items-center gap-[0.3rem]'>
          <p className='text-[0.75rem] text-[#cccccc]'>{postCaption?.length} / 500</p>
          <Image src={`/newUi/images/createPost/pinterest.svg`} width={18} height={18} alt={`social_icon`} className='w-[1.125rem] h-[1.125rem]' />
        </div>

      </div>
    </div>

    {openStorage && <div className='storageOptions w-[10rem] bg-[#ffffff] h-[4.3rem] rounded-[.5rem] absolute bottom-[-4rem] left-[.5rem] ' style={{ boxShadow: "0px 0px 23px -10px rgba(66, 68, 90, 1)" }} >
      <ul className='w-[100%] h-[100%] px-[.5rem]' >
        <li className='w-[100%] flex items-center justify-center gap-[.4rem] text-center py-[.3rem] cursor-pointer'>
          <label htmlFor="imageUpload" className="input flex items-center gap-[.4rem] cursor-pointer">
            <FaImages /> Image
          </label>
          <input type="file" accept="image/*" id="imageUpload" multiple style={{ display: "none" }} onChange={handleFileChange} />
        </li>
        <li className='w-[100%] h-[.5px] bg-[#dbdbdb]/50'></li>
        <li className='w-[100%] flex items-center justify-center gap-[.4rem] text-center py-[.3rem] cursor-pointer'>
          <label htmlFor="videoUpload" className="input flex items-center gap-[.4rem] cursor-pointer">

          <FaVideo />Video
          </label>
          <input
            type="file"
            accept="video/*"
            id="videoUpload"
            style={{ display: "none" }}
            onChange={handleVideoFileChange}
          />
        </li>
      </ul>
    </div>}
  </>
}

export default TextEditor;

{/* <div onClick={()=>editor.commands.toggleBold()} className={`px-[.5rem] py-[.3rem] rounded-[.5rem]  text-[#000000] cursor-pointer text-[1rem]`}><FaBold/></div>
      <div onClick={()=>editor.commands.toggleItalic()} className='px-[.5rem] py-[.3rem]  text-[#000000]  text-[1rem] cursor-pointer'><FaItalic/></div> */}
