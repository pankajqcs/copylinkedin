"use client";
import { useEditor, EditorContent, BubbleMenu } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { useState, useCallback, useEffect, useRef, useContext } from 'react';
import { Extension } from '@tiptap/core';
import '../../app/globals.css'
import { uiContext } from '@/Context/ui.context';
import { CiEraser } from 'react-icons/ci';
import { RxCopy } from 'react-icons/rx';
import { convertToLinkedInFormat } from '@/utils/stringUnicodeConverter';



const SpacePreserver = Extension.create({
  name: 'spacePreserver',
  addKeyboardShortcuts() {
    return {
      'Space': ({ editor }) => {
        if (editor.isActive('code') || editor.isActive('codeBlock')) {
          return false; // Default behavior in code blocks
        }
        editor.commands.insertText('\u00A0'); // Insert non-breaking space
        return true;
      },
    };
  },
});

const HardBreakExtension = Extension.create({
  name: 'hardBreakExtension',
  addKeyboardShortcuts() {
    return {
      'Enter': ({ editor }) => {
        if (editor.isActive('code') || editor.isActive('codeBlock')) {
          return false; // Default behavior in code blocks
        }
        editor.commands.setHardBreak();
        return true;
      },
    };
  },
});

const TiptapEditor = ({ content = '', onChange = () => { } }) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const menuRef = useRef(null);
  const linkButtonRef = useRef(null);


  const clearAll = () => {
    setText('');
    editor.commands.clearContent();
  };
    const copyText = () => {
      if (!text) return alert('Nothing to copy!');
      const htmlData = convertToLinkedInFormat(text)
      navigator.clipboard.writeText(htmlData).then(() => {});
    };


  const editor = useEditor({
    extensions: [
      SpacePreserver,
      HardBreakExtension,
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
        bulletList: {
          HTMLAttributes: {
            class: "list-disc list-outside pl-4",
          }, 
        },
        orderedList: {
          HTMLAttributes: {
            class: "list-decimal list-outside pl-4",
          },
        },
        // Enable other default features
        blockquote: true,
        codeBlock: true,
        horizontalRule: true,
      }),
      Underline,
      Placeholder.configure({
        placeholder: 'Write something...',
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph', 'tableCell'],
        alignments: ['left', 'center', 'right'],
        defaultAlignment: 'left',
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        validate: href => /^https?:\/\//.test(href),
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto',
        },
      }),
      // Table extensions
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'tiptap-table',
        },
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: content,
    onUpdate: ({ editor }) => {
      if (typeof onChange === 'function') {
        const html = editor.getHTML().replace(/\u00A0/g, <p>&nbsp;</p>);
        onChange(html);
      }
    },
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none min-h-[200px] p-4 table-wrapper',
         style: 'white-space: pre-wrap;',
      },
    },
  });


  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuVisible &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        linkButtonRef.current &&
        !linkButtonRef.current.contains(event.target)) {
        setMenuVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuVisible]);

  const {showText, setShowText,text, setText} = useContext(uiContext);

  const setLink = useCallback(() => {
    if (!editor) return;

    const previousUrl = editor.getAttributes('link').href;
    setLinkUrl(previousUrl || '');
    setMenuVisible(true);

    if (editor.state.selection.empty) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: 'text',
          text: 'link text',
          marks: [
            {
              type: 'link',
              attrs: { href: '' },
            },
          ],
        })
        .run();
    }
  }, [editor]);

  const addLink = useCallback(() => {
    if (!editor) return;

    if (!linkUrl.trim()) {
      removeLink();
      return;
    }

    let formattedUrl = linkUrl.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = `https://${formattedUrl}`;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange('link')
      .setLink({ href: formattedUrl })
      .run();

    setMenuVisible(false);
  }, [editor, linkUrl]);

  const removeLink = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().unsetLink().run();
    setMenuVisible(false);
  }, [editor]);

  const addImage = useCallback(() => {
    if (!editor) return;
    const url = window.prompt('Enter the URL of the image:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);
  const insertTable = useCallback(() => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
  }, [editor]);

  const addRowBefore = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().addRowBefore().run();
  }, [editor]);

  const addRowAfter = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().addRowAfter().run();
  }, [editor]);

  const addColumnBefore = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().addColumnBefore().run();
  }, [editor]);

  const addColumnAfter = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().addColumnAfter().run();
  }, [editor]);

  const deleteRow = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().deleteRow().run();
  }, [editor]);

  const deleteColumn = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().deleteColumn().run();
  }, [editor]);

  const deleteTable = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().deleteTable().run();
  }, [editor]);

  if (!editor) {
    return <div className="border border-gray-300 rounded-md p-4 min-h-[200px]">Loading editor...</div>;
  }

  return (
    <div className="space-y-2 relative">
      

      {/* Link Menu */}
      {menuVisible && (
        <div
          ref={menuRef}
          className="absolute z-50 mt-1 flex items-center gap-2 p-2 bg-white shadow-lg border border-gray-300 rounded-md"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setMenuVisible(false);
            }
          }}
        >
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com"
            className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            onKeyDown={(e) => e.key === 'Enter' && addLink()}
            autoFocus
          />
          
        </div>
      )}

      

      {/* Bubble Menu */}
      {editor && editor.isAttached && (
        <BubbleMenu
          editor={editor}
          shouldShow={({ editor }) => editor.isFocused && !menuVisible}
        >
          <div className="flex gap-1 p-1 bg-white shadow-lg rounded-md border border-gray-300">
            {!editor.isActive('table') ? (
              <>
                <button

                  onClick={() => editor.chain().focus().toggleBold().run()}
                  className={`p-1 rounded hover:bg-gray-100 ${editor.isActive('bold') ? 'bg-gray-100 text-blue-600' : ''}`}
                >
                  Bold
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleItalic().run()}
                  className={`p-1 rounded hover:bg-gray-100 ${editor.isActive('italic') ? 'bg-gray-100 text-blue-600' : ''}`}
                >
                  Italic
                </button>
                <button
                  onClick={setLink}
                  className={`p-1 rounded hover:bg-gray-100 ${editor.isActive('link') ? 'bg-gray-100 text-blue-600' : ''}`}
                >
                  Link
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={addRowBefore}
                  className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
                  title="Add Row Before"
                >
                  + Row
                </button>
                <button
                  onClick={addColumnBefore}
                  className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
                  title="Add Column Before"
                >
                  + Column
                </button>
                <button
                  onClick={deleteRow}
                  className="px-3 py-1.5 text-sm bg-red-50 hover:bg-red-100 text-red-600 rounded-md"
                  title="Delete Row"
                >
                  - Row
                </button>
                <button
                  onClick={deleteColumn}
                  className="px-3 py-1.5 text-sm bg-red-50 hover:bg-red-100 text-red-600 rounded-md"
                  title="Delete Column"
                >
                  - Column
                </button>
              </>
            )}
          </div>
        </BubbleMenu>
      )}


      <div className="border border-gray-300 rounded-[.7rem] overflow-y-scroll no-scrollbar">
        <EditorContent editor={editor}  className='overflow-y-scroll no-scrollbar bg-[#ffffff]'/>
        
      </div>
      <div className="flex flex-wrap gap-1 p-1  rounded-t-md ">
        {/* Text Formatting */}
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('bold') ? 'bg-gray-200 text-blue-600' : ''}`}
          title="Bold"
        >
          <span className="font-bold">B</span>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('italic') ? 'bg-gray-200 text-blue-600' : ''}`}
          title="Italic"
        >
          <span className="italic">I</span>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('underline') ? 'bg-gray-200 text-blue-600' : ''}`}
          title="Underline"
        >
          <span className="underline">U</span>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('strike') ? 'bg-gray-200 text-blue-600' : ''}`}
          title="Strikethrough"
        >
          <span className="line-through">S</span>
        </button>

        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('bulletList') ? 'bg-gray-200 text-blue-600' : ''}`}
          title="Bullet List"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor">
            <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('orderedList') ? 'bg-gray-200 text-blue-600' : ''}`}
          title="Numbered List"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor">
            <path d="M10 6h11M10 12h11M10 18h11M4 6h1v4H4V6zM4 16h2v2H4z" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Undo/Redo */}
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${!editor.can().undo() ? 'opacity-50 cursor-not-allowed' : ''}`}
          title="Undo"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor">
            <path d="M3 10h10a7 7 0 0 1 7 7v1M3 10l4-4M3 10l4 4" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${!editor.can().redo() ? 'opacity-50 cursor-not-allowed' : ''}`}
          title="Redo"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor">
            <path d="M21 10H11a7 7 0 0 0-7 7v1m17-8l-4-4m4 4l-4 4" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <button
          onClick={clearAll}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('orderedList') ? 'bg-gray-200 text-blue-600' : ''}`}

        >
          <CiEraser className='text-xl'/>
        </button>

        <button
          onClick={copyText}
          className={`px-4 py-2 bg-[#ffffff]/50 rounded-md hover:bg-gray-200 ${editor.isActive('orderedList') ? 'bg-gray-200 text-blue-600' : ''}`}

        >
          <RxCopy/>
        </button>

      </div>
    </div>
  );
};

export default TiptapEditor;
