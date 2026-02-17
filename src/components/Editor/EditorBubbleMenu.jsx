import React from 'react';
import { BubbleMenu } from '@tiptap/react';
import { Bold, Italic, Strikethrough, Code } from 'lucide-react';
import './EditorComponents.css';

const EditorBubbleMenu = ({ editor }) => {
    if (!editor) {
        return null;
    }

    return (
        <BubbleMenu className="bubble-menu" editor={editor}>
            <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={editor.isActive('bold') ? 'is-active' : ''}
            >
                <Bold size={16} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={editor.isActive('italic') ? 'is-active' : ''}
            >
                <Italic size={16} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={editor.isActive('strike') ? 'is-active' : ''}
            >
                <Strikethrough size={16} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleCode().run()}
                className={editor.isActive('code') ? 'is-active' : ''}
            >
                <Code size={16} />
            </button>
        </BubbleMenu>
    );
};

export default EditorBubbleMenu;
