// src/pages/Admin/components/AdminRichTextEditor.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  IconBold,
  IconItalic,
  IconUnderline,
  IconStrikethrough,
  IconList,
  IconListOrdered,
  IconLink,
  IconImage,
  IconCode,
  IconQuote,
  IconHeading1,
  IconHeading2,
  IconHeading3,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight,
  IconAlignJustify,
  IconUndo,
  IconRedo,
  IconMinus,
  IconX,
  IconCheck,
  IconUpload,
  IconEye,
  IconEyeOff,
  IconCode2,
  IconTable,
  IconHelpCircle
} from '../../../components/icons';

const AdminRichTextEditor = ({
  value = '',
  onChange,
  placeholder = 'Write your content here...',
  minHeight = 300,
  maxHeight = 600,
  className = '',
  readOnly = false,
  loading = false,
  onImageUpload,
  onSave,
  onCancel,
  showPreview = false,
  toolbar = 'full' // 'full', 'basic', 'minimal'
}) => {
  const editorRef = useRef(null);
  const [content, setContent] = useState(value || '');
  const [isPreviewMode, setIsPreviewMode] = useState(showPreview);
  const [wordCount, setWordCount] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);

  useEffect(() => {
    if (value !== content) {
      setContent(value || '');
    }
  }, [value]);

  useEffect(() => {
    // Update counts
    if (editorRef.current) {
      const text = editorRef.current.innerText || '';
      const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
      setWordCount(words);
      setCharacterCount(text.length);
    }
  }, [content]);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    const newContent = editorRef.current?.innerHTML || '';
    setContent(newContent);
    onChange?.(newContent);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    const newContent = editorRef.current?.innerHTML || '';
    setContent(newContent);
    onChange?.(newContent);
  };

  const handleKeyDown = (e) => {
    // Handle tab key
    if (e.key === 'Tab') {
      e.preventDefault();
      document.execCommand('insertHTML', false, '&nbsp;&nbsp;&nbsp;&nbsp;');
    }
  };

  const insertLink = () => {
    const url = prompt('Enter the URL:', 'https://');
    if (url) {
      execCommand('createLink', url);
    }
  };

  const insertImage = () => {
    if (onImageUpload) {
      onImageUpload();
    } else {
      const url = prompt('Enter the image URL:', 'https://');
      if (url) {
        execCommand('insertImage', url);
      }
    }
  };

  const insertTable = () => {
    const rows = prompt('Number of rows:', '3');
    const cols = prompt('Number of columns:', '3');
    if (rows && cols) {
      let tableHTML = '<table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse;">';
      for (let i = 0; i < parseInt(rows); i++) {
        tableHTML += '<tr>';
        for (let j = 0; j < parseInt(cols); j++) {
          tableHTML += '<td>&nbsp;</td>';
        }
        tableHTML += '</tr>';
      }
      tableHTML += '</table><br/>';
      execCommand('insertHTML', tableHTML);
    }
  };

  const getToolbarConfig = () => {
    const fullToolbar = [
      { group: 'text', items: [
        { icon: <IconBold className="w-4 h-4" />, command: 'bold', label: 'Bold' },
        { icon: <IconItalic className="w-4 h-4" />, command: 'italic', label: 'Italic' },
        { icon: <IconUnderline className="w-4 h-4" />, command: 'underline', label: 'Underline' },
        { icon: <IconStrikethrough className="w-4 h-4" />, command: 'strikeThrough', label: 'Strikethrough' },
      ]},
      { group: 'headings', items: [
        { icon: <IconHeading1 className="w-4 h-4" />, command: 'formatBlock', value: 'h1', label: 'Heading 1' },
        { icon: <IconHeading2 className="w-4 h-4" />, command: 'formatBlock', value: 'h2', label: 'Heading 2' },
        { icon: <IconHeading3 className="w-4 h-4" />, command: 'formatBlock', value: 'h3', label: 'Heading 3' },
      ]},
      { group: 'lists', items: [
        { icon: <IconList className="w-4 h-4" />, command: 'insertUnorderedList', label: 'Bullet List' },
        { icon: <IconListOrdered className="w-4 h-4" />, command: 'insertOrderedList', label: 'Numbered List' },
      ]},
      { group: 'alignment', items: [
        { icon: <IconAlignLeft className="w-4 h-4" />, command: 'justifyLeft', label: 'Align Left' },
        { icon: <IconAlignCenter className="w-4 h-4" />, command: 'justifyCenter', label: 'Align Center' },
        { icon: <IconAlignRight className="w-4 h-4" />, command: 'justifyRight', label: 'Align Right' },
        { icon: <IconAlignJustify className="w-4 h-4" />, command: 'justifyFull', label: 'Justify' },
      ]},
      { group: 'insert', items: [
        { icon: <IconLink className="w-4 h-4" />, command: 'link', action: insertLink, label: 'Insert Link' },
        { icon: <IconImage className="w-4 h-4" />, command: 'image', action: insertImage, label: 'Insert Image' },
        { icon: <IconTable className="w-4 h-4" />, command: 'table', action: insertTable, label: 'Insert Table' },
      ]},
      { group: 'misc', items: [
        { icon: <IconQuote className="w-4 h-4" />, command: 'formatBlock', value: 'blockquote', label: 'Quote' },
        { icon: <IconCode className="w-4 h-4" />, command: 'formatBlock', value: 'pre', label: 'Code Block' },
        { icon: <IconMinus className="w-4 h-4" />, command: 'insertHorizontalRule', label: 'Horizontal Rule' },
      ]},
      { group: 'history', items: [
        { icon: <IconUndo className="w-4 h-4" />, command: 'undo', label: 'Undo' },
        { icon: <IconRedo className="w-4 h-4" />, command: 'redo', label: 'Redo' },
      ]},
    ];

    if (toolbar === 'basic') {
      return fullToolbar.filter(group => 
        ['text', 'lists', 'insert'].includes(group.group)
      );
    }

    if (toolbar === 'minimal') {
      return fullToolbar.filter(group => 
        ['text', 'lists'].includes(group.group)
      );
    }

    return fullToolbar;
  };

  const toolbarItems = getToolbarConfig();

  if (loading) {
    return (
      <div className={`glass rounded-xl border border-glass-border p-8 ${className}`}>
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400 mx-auto"></div>
            <p className="text-text-secondary text-sm mt-2">Loading editor...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`glass rounded-xl border border-glass-border overflow-hidden ${className}`}>
      {/* Toolbar */}
      {!readOnly && (
        <div className="border-b border-glass-border p-2">
          <div className="flex flex-wrap gap-1">
            {toolbarItems.map((group, groupIndex) => (
              <React.Fragment key={groupIndex}>
                {groupIndex > 0 && (
                  <div className="w-px h-6 bg-glass-border mx-1" />
                )}
                <div className="flex flex-wrap gap-1">
                  {group.items.map((item, itemIndex) => (
                    <button
                      key={itemIndex}
                      onClick={() => {
                        if (item.action) {
                          item.action();
                        } else if (item.value) {
                          execCommand(item.command, item.value);
                        } else {
                          execCommand(item.command);
                        }
                      }}
                      className="p-1.5 rounded hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors"
                      title={item.label}
                      aria-label={item.label}
                    >
                      {item.icon}
                    </button>
                  ))}
                </div>
              </React.Fragment>
            ))}

            {/* Preview toggle */}
            <div className="w-px h-6 bg-glass-border mx-1" />
            <button
              onClick={() => setIsPreviewMode(!isPreviewMode)}
              className={`p-1.5 rounded hover:bg-white/5 transition-colors ${
                isPreviewMode ? 'text-primary-400' : 'text-text-secondary'
              }`}
              title={isPreviewMode ? 'Show editor' : 'Show preview'}
              aria-label={isPreviewMode ? 'Show editor' : 'Show preview'}
            >
              {isPreviewMode ? <IconEyeOff className="w-4 h-4" /> : <IconEye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {/* Editor / Preview */}
      <div style={{ minHeight, maxHeight }} className="relative">
        {isPreviewMode && !readOnly ? (
          <div
            className="prose prose-invert prose-lg max-w-none p-4 overflow-y-auto"
            style={{ maxHeight }}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : readOnly ? (
          <div
            className="prose prose-invert prose-lg max-w-none p-4 overflow-y-auto"
            style={{ maxHeight }}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            className="p-4 outline-none text-text-primary min-h-[200px] overflow-y-auto"
            style={{ maxHeight }}
            placeholder={placeholder}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {/* Placeholder */}
        {!content && !isPreviewMode && !readOnly && (
          <div className="absolute top-4 left-4 text-text-secondary pointer-events-none">
            {placeholder}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-glass-border bg-glass-background">
        <div className="flex items-center gap-3 text-xs text-text-secondary">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{characterCount} characters</span>
          <span>•</span>
          <button
            onClick={() => {
              const selection = window.getSelection();
              if (selection && selection.toString()) {
                alert(`Selected text: "${selection.toString()}"`);
              }
            }}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <IconHelpCircle className="w-3 h-3" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          {onCancel && (
            <button
              onClick={onCancel}
              className="px-3 py-1 rounded-lg text-sm text-text-secondary hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
          )}
          {onSave && (
            <button
              onClick={() => onSave(content)}
              className="px-3 py-1 rounded-lg text-sm glass border-primary-400/20 text-primary-400 hover:bg-primary-400/10 transition-colors flex items-center gap-1"
            >
              <IconCheck className="w-3 h-3" />
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminRichTextEditor;