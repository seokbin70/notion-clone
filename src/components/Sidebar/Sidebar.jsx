import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import useStore from '../../store/useStore';
import PageItem from './PageItem';
import './Sidebar.css';

const Sidebar = () => {
    console.log("Sidebar rendering");
    const { pages, addPage, deletePage, isSidebarOpen } = useStore();
    const navigate = useNavigate();

    const handleAddPage = () => {
        const newPageId = addPage();
        navigate(`/page/${newPageId}`);
    };

    const handlePageClick = (id) => {
        navigate(`/page/${id}`);
    };

    if (!isSidebarOpen) return null;

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="user-info">
                    <span className="user-avatar">U</span>
                    <span className="user-name">User's Workspace</span>
                </div>
            </div>

            <div className="sidebar-content">
                <div className="section-title">Private</div>
                <div className="page-list">
                    {pages.filter(p => !p.parentId).map((page) => (
                        <PageItem key={page.id} page={page} />
                    ))}
                    <button className="add-page-button" onClick={handleAddPage}>
                        <Plus size={16} /> New Page
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
