"use client"
import React, { useState, useEffect, useRef, useContext } from 'react';        // ← include React & hooks
import { FONT_FAMILIES } from '@/libs/fontFamilies';
import { RxCopy } from "react-icons/rx";
import { CiEraser } from "react-icons/ci";
import {
  Bold as IconBold,
  Italic as IconItalic,
  Underline as IconUnderline,
  Strikethrough as IconStrike,
  Code as IconCode,
  List as IconBullet,
  ListOrdered as IconNumbered,
  Link as IconLink,
  ArrowUp as IconSuperscript,
  ArrowDown as IconSubscript,
  Smartphone as IconMobile,
  Tablet as IconTablet,
  Monitor as IconDesktop,
  ThumbsUp as IconLike,           // LinkedIn “Like” icon
  MessageCircle as IconComment,   // LinkedIn “Comment” icon
  Repeat as IconRepost,           // LinkedIn “Repost” icon
  Send as IconSend                // LinkedIn “Send” icon
} from 'lucide-react';
import Navbar from '@/components/HomeComponent/NavbarHome/NavbarHome';
import Footer from '@/components/HomeComponent/Footer/Footer';
import logo from "../../../public/images/qcs.png"
import FooterComponent from '@/components/common/FooterComponent';
import NavbarComponent from '@/components/common/NavbarComponent';
import TiptapEditor from '@/components/EditorComponent/TiptapEditor';
import { convertToLinkedInFormat } from '@/utils/stringUnicodeConverter';
import { uiContext } from '@/Context/ui.context';

const TOOL_STYLES = [
  'bold', 'italic', 'underline', 'strikethrough', 'bolditalic',
  'script', 'monospace', 'smallcaps', 'doublestruck', 'fraktur',
  'squared', 'subscript', 'superscript', 'bullet', 'numbered'
];
const ICON_MAP = {
  bold: <IconBold size={15} />,
  italic: <IconItalic size={15} />,
  underline: <IconUnderline size={15} />,
  strikethrough: <IconStrike size={15} />,
  bolditalic: <><IconBold size={16} /> <IconItalic size={16} /></>,
  script: <span className="icon-script">𝓐</span>,
  monospace: <IconCode size={15} />,
  smallcaps: <span className="icon-smallcaps">ᴅ</span>,
  doublestruck: <span className="icon-ds">𝔸</span>,
  fraktur: <span className="icon-fraktur">𝔉</span>,
  squared: <span className="icon-sq">🄰</span>,
  subscript: <IconSubscript size={15} />,
  superscript: <IconSuperscript size={15} />,
  link: <IconLink size={15} />,
  bullet: <IconBullet size={15} />,
  numbered: <IconNumbered size={15} />
};
const TRUNCATE_LIMIT = 200;
export default function Home() {


  const [extraText, setExtraText] = useState(false);
  const [font, setFont] = useState(FONT_FAMILIES[0]);
  const [view, setView] = useState('desktop');
  const [expanded, setExpanded] = useState(false);
  const editorRef = useRef(null);
  const previewRef = useRef(null);

  const {showText, setShowText,text, setText} = useContext(uiContext);

  useEffect(()=>{
    const formatData = convertToLinkedInFormat(text);
    setShowText(formatData);
  },[text])
  
  const clearAll = () => setText('');
  const copyText = () => {
    if (!text) return alert('Nothing to copy!');
    const htmlData = convertToLinkedInFormat(text)
    navigator.clipboard.writeText(htmlData).then(() => {});
  };


  return (
    <main className=" pt-[140px] bg-[#5E788F]/85 rounded-none">
      <NavbarComponent />
      <h2 className='text-center text-[#3c4e5e] text-[50px] mb-6 font-bold'>Instagram Text Fomatter</h2>
      <div className="editor-preview max-w-[85%] mx-auto py-[16px] overflow-hidden">
        <section className="editor-card  flex-1">
          <TiptapEditor
              content={text.length > 0 ? text : ""}
              onChange={(html) =>
                setText(html)
              }
          />
          {/* <div className="toolbar-bottom modern-toolbar">
            <button onClick={clearAll} className='cursor-pointer transition-transform duration-200 transform bg-blue-500 rounded-lg my-2 p-1 w-36 h-8 flex justify-center items-center gap-2'><CiEraser className='text-xl'/><span>Clear</span></button>
            <button onClick={copyText} className='cursor-pointer transition-transform duration-200 transform bg-[#F1813B] rounded-lg my-2 p-1 w-36 flex justify-center items-center gap-2'><RxCopy/><span>Copy</span></button>
          </div> */}
          <div className='grid grid-cols-2 justify-evenly gap-3'>
            

          </div>
        </section>
        <section className="preview-card max-w-[49%] flex-1 overflow-x-hidden" >
          <div className="device-toggle">
            <button onClick={() => { setView('mobile'); setExpanded(false); }} className={view === 'mobile' ? 'active' : ''}>
              <IconMobile size={15} />
            </button>
            <button onClick={() => { setView('tablet'); setExpanded(false); }} className={view === 'tablet' ? 'active' : ''}>
              <IconTablet size={15}/>
            </button>
            <button onClick={() => { setView('desktop'); setExpanded(false); }} className={view === 'desktop' ? 'active' : ''}>
              <IconDesktop size={15}/>
            </button>
          </div>
          <div
            ref={previewRef}
            className={`preview-container device-${view}`}
            style={{ fontFamily: font }}
          >
            <div className="linkedin-post max-w-[100%] overflow-x-hidden ">
              <div className="post-header">
                <img src={`./images/qcs.png`} alt="QCS Logo" className="avatar-img" />
                <div>
                  <strong>QuantumCrafters Studio</strong>
                  <span>Elevate with QCS · 12h</span>
                </div>
              </div>
              <div className="postContent">
                <p className={`peraGraph ${extraText ? "" : "postText"}`}>{showText}</p>
                {showText.length > 190 && <span className="text-[#4d7ef9] select-none cursor-pointer px-[.43rem]" onClick={() => setExtraText(!extraText)}>{extraText ? "less" : "more"}</span>}
                <p className="peraGraph "></p>
              </div>
              <div className="post-stats">
                <span className="reactions">👍 ❤️ 🏅 253</span>
                <span className="comments-reposts">28 comments · 56 reposts</span>
              </div>
              <div className="post-actions">
                <button className="action-btn"><IconLike size={16} /> <span>Like</span></button>
                <button className="action-btn"><IconComment size={16} /> <span>Comment</span></button>
                <button className="action-btn"><IconRepost size={16} /> <span>Repost</span></button>
                <button className="action-btn"><IconSend size={16} /> <span>Send</span></button>
              </div> 
              <div className="post-footer">
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="mainContainer font-syne relative bg-[url(/images/homeImages/grain.png)] bg-cover bg-no-repeat w-full min-h-[60vh] overflow-hidden mt-20">
        <div className="bg-[#5E788F]/85 py-10">
          <FooterComponent  />
        </div>
      </div>
    </main>
  );
}
