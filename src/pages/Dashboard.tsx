import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import { Note } from '../types';
import { 
  Plus, 
  Search, 
  Trash2, 
  LogOut, 
  Menu, 
  X,
  FileText,
  Save
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Desktop default
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Editor State
  const [editorTitle, setEditorTitle] = useState('');
  const [editorContent, setEditorContent] = useState('');

  // Fetch Notes
  const fetchNotes = useCallback(async () => {
    try {
      const response = await api.listNotes();
      setNotes(response.notes || []);
    } catch (error) {
      console.error('Failed to fetch notes', error);
      setNotes([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Handle Note Selection
  useEffect(() => {
    if (selectedNoteId) {
      const note = notes.find((n) => n.id === selectedNoteId);
      if (note) {
        setEditorTitle(note.title || '');
        setEditorContent(note.content || '');
        // On mobile, close menu when selecting
        if (window.innerWidth < 768) {
          setMobileMenuOpen(false);
        }
      }
    } else {
        setEditorTitle('');
        setEditorContent('');
    }
  }, [selectedNoteId, notes]);

  const handleCreateNote = async () => {
    try {
      const newNote = await api.createNote({ title: '', content: '' });
      setNotes([newNote, ...notes]);
      setSelectedNoteId(newNote.id);
    } catch (error) {
      console.error('Failed to create note', error);
    }
  };

  const handleDeleteNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    try {
      await api.deleteNote(id);
      setNotes(notes.filter((n) => n.id !== id));
      if (selectedNoteId === id) setSelectedNoteId(null);
    } catch (error) {
      console.error('Failed to delete note', error);
    }
  };

  // Debounced Auto-save
  const saveTimeoutRef = useRef<any>(null);

  const handleEditorChange = (field: 'title' | 'content', value: string) => {
    if (field === 'title') setEditorTitle(value);
    if (field === 'content') setEditorContent(value);

    if (!selectedNoteId) return;

    setIsSaving(true);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const updated = await api.updateNote(selectedNoteId, {
          title: field === 'title' ? value : editorTitle,
          content: field === 'content' ? value : editorContent,
        });
        
        // Update local list state to reflect changes (e.g. title in sidebar)
        setNotes((prev) => 
            prev.map((n) => n.id === selectedNoteId ? updated : n)
                .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        );
      } catch (error) {
        console.error('Auto-save failed', error);
      } finally {
        setIsSaving(false);
      }
    }, 1000);
  };

  const filteredNotes = notes.filter(
    (n) =>
      (n.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (n.content || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar - Desktop */}
      <aside
        className={`${
          isSidebarOpen ? 'w-80' : 'w-0'
        } hidden md:flex flex-col border-r border-slate-200 bg-slate-50 transition-all duration-300 ease-in-out overflow-hidden`}
      >
        <SidebarContent
          user={user}
          notes={filteredNotes}
          selectedNoteId={selectedNoteId}
          onSelect={setSelectedNoteId}
          onCreate={handleCreateNote}
          onDelete={handleDeleteNote}
          onSearch={setSearchQuery}
          onLogout={logout}
        />
      </aside>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          <div className="relative w-4/5 max-w-xs bg-slate-50 h-full shadow-xl">
             <button 
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-2 right-2 p-2 text-slate-500"
             >
                <X className="w-6 h-6" />
             </button>
             <SidebarContent
                user={user}
                notes={filteredNotes}
                selectedNoteId={selectedNoteId}
                onSelect={setSelectedNoteId}
                onCreate={handleCreateNote}
                onDelete={handleDeleteNote}
                onSearch={setSearchQuery}
                onLogout={logout}
             />
          </div>
          <div className="flex-1 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)}></div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <header className="h-14 border-b border-slate-200 flex items-center justify-between px-4 bg-white z-10">
          <div className="flex items-center">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-md"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="hidden md:block p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-md"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
             {isSaving ? (
                 <span className="flex items-center"><Save className="w-3 h-3 mr-1 animate-pulse"/> Saving...</span>
             ) : (
                 <span className="flex items-center"><CheckCircleIcon className="w-3 h-3 mr-1"/> Saved</span>
             )}
          </div>
        </header>

        {/* Editor Area */}
        {selectedNoteId ? (
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-6 py-8 md:py-12 min-h-full flex flex-col">
              <input
                type="text"
                value={editorTitle}
                onChange={(e) => handleEditorChange('title', e.target.value)}
                placeholder="Untitled Note"
                className="text-4xl font-bold text-slate-800 placeholder-slate-300 border-none focus:ring-0 bg-transparent w-full mb-4 px-0"
              />
              <textarea
                value={editorContent}
                onChange={(e) => handleEditorChange('content', e.target.value)}
                placeholder="Start typing..."
                className="flex-1 w-full resize-none border-none focus:ring-0 bg-transparent text-lg text-slate-600 leading-relaxed font-serif outline-none px-0"
                spellCheck={false}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <FileText className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg">Select a note to view</p>
            <button 
                onClick={handleCreateNote}
                className="mt-4 text-primary hover:underline text-sm font-medium"
            >
                Or create a new one
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

// Sub-components for cleaner file

const CheckCircleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
)

interface SidebarProps {
  user: any;
  notes: Note[];
  selectedNoteId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onSearch: (q: string) => void;
  onLogout: () => void;
}

const SidebarContent: React.FC<SidebarProps> = ({
  user,
  notes,
  selectedNoteId,
  onSelect,
  onCreate,
  onDelete,
  onSearch,
  onLogout
}) => {
  return (
    <div className="flex flex-col h-full w-full">
      {/* User Info */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.full_name?.charAt(0) || 'U'}
          </div>
          <div className="truncate">
            <p className="text-sm font-medium text-slate-900 truncate">{user?.full_name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={onLogout} className="text-slate-400 hover:text-slate-600">
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Search & Add */}
      <div className="p-4 space-y-3">
        <button
          onClick={onCreate}
          className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          <Plus className="w-4 h-4 mr-2" /> New Note
        </button>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-400 focus:outline-none focus:placeholder-slate-500 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
            placeholder="Search notes..."
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Note List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {notes.length === 0 ? (
          <div className="text-center py-10 px-4 text-slate-400 text-sm">
            No notes found. Create your first one!
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {notes.map((note) => (
              <li
                key={note.id}
                onClick={() => onSelect(note.id)}
                className={`group relative p-4 hover:bg-white cursor-pointer transition-colors ${
                  selectedNoteId === note.id ? 'bg-white border-l-4 border-primary' : 'bg-transparent border-l-4 border-transparent'
                }`}
              >
                <div className="flex justify-between items-start">
                    <h3 className={`text-sm font-medium truncate pr-6 ${selectedNoteId === note.id ? 'text-primary' : 'text-slate-800'}`}>
                    {note.title || 'Untitled'}
                    </h3>
                </div>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2 h-8">
                  {note.content || 'No additional text'}
                </p>
                <div className="mt-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 flex items-center">
                        {new Date(note.updated_at).toLocaleDateString()}
                    </span>
                    <button
                    onClick={(e) => onDelete(note.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-opacity"
                    title="Delete note"
                    >
                    <Trash2 className="w-3 h-3" />
                    </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;