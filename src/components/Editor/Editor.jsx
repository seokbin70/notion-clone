import React, { useEffect, useState, useRef } from 'react';
import { Image, Smile, Bold, Italic, Strikethrough, Code } from 'lucide-react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { useParams } from 'react-router-dom';
import useStore from '../../store/useStore';
import { getSuggestionItems } from './suggestion';

import SlashCommand from './SlashCommand';
import './Editor.css';

const Editor = () => {
    const { pageId } = useParams();
    const { pages, updatePage } = useStore();

    // Bubble Menu State
    const [bubbleMenuProps, setBubbleMenuProps] = useState({ show: false, x: 0, y: 0 });
    const bubbleMenuRef = useRef(null);



    const page = pages.find(p => p.id === pageId);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Type '/' for commands...",
            }),
            SlashCommand,
        ],
        content: page?.content || '',
        onUpdate: ({ editor }) => {
            updatePage(pageId, { content: editor.getJSON() });

            updatePage(pageId, { content: editor.getJSON() });
        },
        onSelectionUpdate: ({ editor }) => {
            // Bubble Menu Logic
            if (!editor) return;
            const { selection } = editor.state;
            const { empty } = selection;

            if (empty) {
                setBubbleMenuProps({ show: false, x: 0, y: 0 });
                return;
            }

            const { from, to } = selection;
            const start = editor.view.coordsAtPos(from);
            const end = editor.view.coordsAtPos(to);

            // Calculate center position relative to the viewport
            const left = (start.left + end.right) / 2;
            const top = start.top - 10; // slightly above

            setBubbleMenuProps({ show: true, x: left, y: top });
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
            },
        },
    });

    // Update editor content when page changes
    useEffect(() => {
        if (editor && page) {
            if (editor.isEmpty && page.content) {
                editor.commands.setContent(page.content);
            }
        }
    }, [pageId, editor]);

    // Handle title change
    const handleTitleChange = (e) => {
        updatePage(pageId, { title: e.target.value });
    };

    // Handle cover change
    const handleAddCover = () => {
        const gradients = [
            'linear-gradient(to right, #ff9966, #ff5e62)',
            'linear-gradient(to right, #00c6ff, #0072ff)',
            'linear-gradient(to right, #e1eec3, #f05053)',
            'linear-gradient(to right, #7f00ff, #e100ff)',
        ];
        const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
        updatePage(pageId, { coverImage: randomGradient });
    };

    const handleChangeCover = () => {
        handleAddCover(); // Just cycle for now
    };

    const handleIconClick = () => {
        const emojis = ['📄', '📝', '💡', '🚀', '⭐', '✅', '🔥', '🎉'];
        const currentIconIndex = emojis.indexOf(page.icon);
        const nextIcon = emojis[(currentIconIndex + 1) % emojis.length];
        updatePage(pageId, { icon: nextIcon });
    };

    if (!page) {
        return <div className="editor-loading">Page not found</div>;
    }

    return (
        <div className="editor-container" style={{ padding: 0, position: 'relative' }}>
            {/* Custom Bubble Menu */}
            {editor && bubbleMenuProps.show && (
                <div
                    ref={bubbleMenuRef}
                    className="custom-bubble-menu"
                    style={{
                        position: 'fixed',
                        left: bubbleMenuProps.x,
                        top: bubbleMenuProps.y,
                        transform: 'translate(-50%, -100%)',
                        backgroundColor: 'white',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        border: '1px solid #e1e1e1',
                        borderRadius: '6px',
                        padding: '4px',
                        display: 'flex',
                        gap: '4px',
                        zIndex: 50,
                        marginTop: '-8px'
                    }}
                >
                    <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'is-active p-1 bg-gray-100 rounded' : 'p-1 hover:bg-gray-50 rounded'}>
                        <Bold size={16} />
                    </button>
                    <button onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'is-active p-1 bg-gray-100 rounded' : 'p-1 hover:bg-gray-50 rounded'}>
                        <Italic size={16} />
                    </button>
                    <button onClick={() => editor.chain().focus().toggleStrike().run()} className={editor.isActive('strike') ? 'is-active p-1 bg-gray-100 rounded' : 'p-1 hover:bg-gray-50 rounded'}>
                        <Strikethrough size={16} />
                    </button>
                    <button onClick={() => editor.chain().focus().toggleCode().run()} className={editor.isActive('code') ? 'is-active p-1 bg-gray-100 rounded' : 'p-1 hover:bg-gray-50 rounded'}>
                        <Code size={16} />
                    </button>
                </div>
            )}



            {/* Cover Image */}
            <div className={`cover-image-container ${page.coverImage ? 'has-cover' : ''}`}>
                {page.coverImage && <div className="cover-image" style={{ background: page.coverImage }}></div>}
                <div className="cover-actions">
                    <button className="change-cover-btn" onClick={handleChangeCover}>
                        Change Cover
                    </button>
                </div>
            </div>

            {/* Header (Icon + Title) */}
            <div className={`editor-header ${page.coverImage ? 'has-cover' : ''}`} style={{ padding: '0 40px' }}>
                {!page.coverImage && (
                    <button className="add-cover-btn" onClick={handleAddCover}>
                        <Image size={14} /> Add Cover
                    </button>
                )}
                <div className="editor-icon" onClick={handleIconClick} title="Click to change icon">
                    {page.icon}
                </div>
                <input
                    type="text"
                    className="editor-title-input"
                    value={page.title}
                    onChange={handleTitleChange}
                    placeholder="Untitled"
                />
            </div>

            {/* Editor Content */}
            <div style={{ padding: '0 40px' }}>
                <EditorContent editor={editor} className="editor-content" />
            </div>
        </div>
    );
};

export default Editor;
