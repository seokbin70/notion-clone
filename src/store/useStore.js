import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      isSidebarOpen: true,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      
      pages: [],
      addPage: (parentId = null) => {
        const newPage = {
          id: crypto.randomUUID(),
          title: 'Untitled',
          icon: '📄',
          content: null,
          parentId,
          createdAt: Date.now(),
        };
        
        set((state) => ({
          pages: [...state.pages, newPage]
        }));
        
        return newPage.id;
      },
      
      deletePage: (id) => {
        set((state) => ({
          pages: state.pages.filter(page => page.id !== id && page.parentId !== id)
        }));
      },
      
      updatePage: (id, updates) => {
        set((state) => ({
          pages: state.pages.map(page => 
            page.id === id ? { ...page, ...updates } : page
          )
        }));
      }
    }),
    {
      name: 'notion-clone-storage',
    }
  )
);

export default useStore;
