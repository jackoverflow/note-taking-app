'use client';

import { useState, useEffect } from 'react';
import { Note, api } from '@/lib/api';
import NoteCard from './NoteCard';
import NoteForm from './NoteForm';
import ConfirmationDialog from '../ui/ConfirmationDialog';
import { useToast } from '@/contexts/ToastContext';

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);
  const { showSuccess, showError } = useToast();

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await api.getNotes();
      setNotes(response.notes);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreateNote = async (data: { title: string; content?: string }) => {
    try {
      await api.createNote(data);
      setShowForm(false);
      setEditingNote(null); // Reset editing state
      showSuccess('Note created successfully! 📝');
      fetchNotes(); // Refresh the list
    } catch (err) {
      throw err; // Let the form handle the error
    }
  };

  const handleUpdateNote = async (id: string, data: { title?: string; content?: string }) => {
    try {
      await api.updateNote(id, data);
      setEditingNote(null);
      setShowForm(false); // Close the form
      showSuccess('Note updated successfully! ✏️');
      fetchNotes(); // Refresh the list
    } catch (err) {
      throw err; // Let the form handle the error
    }
  };

  const handleDeleteNote = (note: Note) => {
    setNoteToDelete(note);
    setShowDeleteDialog(true);
  };

  const confirmDeleteNote = async () => {
    if (!noteToDelete) return;
    
    try {
      await api.deleteNote(noteToDelete.id);
      showSuccess('Note deleted successfully! 🗑️');
      fetchNotes(); // Refresh the list
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete note';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setShowDeleteDialog(false);
      setNoteToDelete(null);
    }
  };

  const cancelDeleteNote = () => {
    setShowDeleteDialog(false);
    setNoteToDelete(null);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
    setShowForm(false);
  };

  const handleOpenCreateForm = () => {
    setEditingNote(null); // Ensure we're in create mode
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>
        <button
          onClick={handleOpenCreateForm}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add New Note
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-md shadow-lg rounded-md bg-white">
            <NoteForm
              note={editingNote}
              onSubmit={editingNote ? 
                (data) => handleUpdateNote(editingNote.id, data) : 
                handleCreateNote
              }
              onCancel={handleCancelEdit}
            />
          </div>
        </div>
      )}

      {notes.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No notes yet</div>
          <p className="text-gray-400 mt-2">Create your first note to get started!</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={() => handleEditNote(note)}
              onDelete={() => handleDeleteNote(note)}
            />
          ))}
        </div>
      )}

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={showDeleteDialog}
        title="Delete Note"
        message={`Are you sure you want to delete "${noteToDelete?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeleteNote}
        onCancel={cancelDeleteNote}
        type="danger"
      />
    </div>
  );
}
