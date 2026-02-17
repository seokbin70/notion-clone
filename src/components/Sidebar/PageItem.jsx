import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2, FileText, ChevronRight, ChevronDown } from 'lucide-react';
import useStore from '../../store/useStore';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const PageItem = ({ page, level = 0 }) => {
    const { pages, addPage, deletePage } = useStore();
    const navigate = useNavigate();
    const { pageId } = useParams();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const childPages = pages.filter((p) => p.parentId === page.id);
    const hasChildren = childPages.length > 0;
    const isActive = page.id === pageId;

    const handleExpand = (e) => {
        e.stopPropagation();
        setIsExpanded(!isExpanded);
    };

    const handleAddChild = (e) => {
        e.stopPropagation();
        if (!isExpanded) setIsExpanded(true);
        const newPageId = addPage(page.id);
        navigate(`/page/${newPageId}`);
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        deletePage(page.id);
        if (isActive) {
            navigate('/');
        }
    };

    const handlePageClick = () => {
        navigate(`/page/${page.id}`);
    };

    return (
        <div className="page-item-container">
            <div
                className={clsx('page-item', { 'is-active': isActive })}
                style={{ paddingLeft: `${level * 12 + 12}px` }}
                onClick={handlePageClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <button
                    className={clsx('toggle-button', { 'is-hidden': !hasChildren })}
                    onClick={handleExpand}
                >
                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <span className="page-icon">{page.icon || <FileText size={16} />}</span>
                <span className="page-title">{page.title || 'Untitled'}</span>

                <div className={clsx('page-actions', { 'is-visible': isHovered })}>
                    <button className="action-button" onClick={handleDelete} title="Delete">
                        <Trash2 size={14} />
                    </button>
                    <button className="action-button" onClick={handleAddChild} title="Add sub-page">
                        <Plus size={14} />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && hasChildren && (
                    <motion.div
                        className="page-children"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {childPages.map((child) => (
                            <PageItem key={child.id} page={child} level={level + 1} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {isExpanded && childPages.length === 0 && (
                <div className="page-no-children" style={{ paddingLeft: `${(level + 1) * 12 + 24}px` }}>
                    No pages inside
                </div>
            )}
        </div>
    );
};

export default PageItem;
