import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { BookOpen, Plus } from 'lucide-react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import { PageLoading } from './components/Loading';
import { contactAPI } from './services/api';

function App() {
  // State management
  const [contacts, setContacts] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalContacts: 0,
    limit: 10
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [isDeletingContact, setIsDeletingContact] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);

  // Fetch contacts from API
  const fetchContacts = async (page = 1, limit = 10) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await contactAPI.getContacts(page, limit);
      
      if (response.success) {
        setContacts(response.data || []);
        setPagination(response.pagination || {});
      } else {
        throw new Error(response.message || 'Failed to fetch contacts');
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
      setError(error.message || 'Failed to load contacts');
      toast.error('Failed to load contacts');
    } finally {
      setIsLoading(false);
    }
  };

  // Add new contact
  const handleAddContact = async (contactData) => {
    try {
      setIsAddingContact(true);
      
      const response = await contactAPI.addContact(contactData);
      
      if (response.success) {
        toast.success('Contact added successfully!');
        setShowForm(false);
        
        // Refresh the contact list
        await fetchContacts(pagination.currentPage, pagination.limit);
      } else {
        throw new Error(response.message || 'Failed to add contact');
      }
    } catch (error) {
      console.error('Error adding contact:', error);
      toast.error(error.message || 'Failed to add contact');
      throw error; // Re-throw to handle form validation errors
    } finally {
      setIsAddingContact(false);
    }
  };

  // Delete contact
  const handleDeleteContact = async (contactId) => {
    try {
      setIsDeletingContact(true);
      
      const response = await contactAPI.deleteContact(contactId);
      
      if (response.success) {
        toast.success('Contact deleted successfully!');
        
        // Update local state immediately
        setContacts(prev => prev.filter(contact => contact.id !== contactId));
        
        // Update pagination if needed
        const newTotalContacts = pagination.totalContacts - 1;
        const newTotalPages = Math.ceil(newTotalContacts / pagination.limit);
        
        // If current page becomes empty and it's not the first page, go to previous page
        if (contacts.length === 1 && pagination.currentPage > 1) {
          await fetchContacts(pagination.currentPage - 1, pagination.limit);
        } else {
          // Update pagination state
          setPagination(prev => ({
            ...prev,
            totalContacts: newTotalContacts,
            totalPages: newTotalPages
          }));
        }
      } else {
        throw new Error(response.message || 'Failed to delete contact');
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
      toast.error(error.message || 'Failed to delete contact');
    } finally {
      setIsDeletingContact(false);
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage !== pagination.currentPage) {
      fetchContacts(newPage, pagination.limit);
    }
  };

  // Handle items per page change
  const handleItemsPerPageChange = (newLimit) => {
    if (newLimit !== pagination.limit) {
      fetchContacts(1, newLimit); // Reset to first page
    }
  };

  // Toggle form visibility
  const handleToggleForm = () => {
    setShowForm(prev => !prev);
  };

  // Initial data fetch
  useEffect(() => {
    fetchContacts();
  }, []);

  // Health check on app start
  useEffect(() => {
    const checkAPIHealth = async () => {
      try {
        await contactAPI.healthCheck();
      } catch (error) {
        console.error('API health check failed:', error);
        toast.error('Unable to connect to server');
      }
    };
    
    checkAPIHealth();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast Notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fff',
            color: '#333',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">
                Contact Book
              </h1>
            </div>
            <button
              onClick={handleToggleForm}
              disabled={isLoading || isAddingContact}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Add Contact</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Contact Form */}
          {showForm && (
            <div className="mb-8">
              <ContactForm
                onSubmit={handleAddContact}
                onCancel={() => setShowForm(false)}
                isLoading={isAddingContact}
              />
            </div>
          )}

          {/* Error State */}
          {error && !isLoading && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="text-red-800">
                <h3 className="font-medium">Error loading contacts</h3>
                <p className="text-sm mt-1">{error}</p>
                <button 
                  onClick={() => fetchContacts(pagination.currentPage, pagination.limit)}
                  className="mt-3 text-sm bg-red-100 hover:bg-red-200 px-3 py-1 rounded transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && contacts.length === 0 ? (
            <PageLoading message="Loading contacts..." />
          ) : (
            <>
              {/* Contact List */}
              <ContactList
                contacts={contacts}
                pagination={pagination}
                isLoading={isLoading}
                onDeleteContact={handleDeleteContact}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
                isDeletingContact={isDeletingContact}
              />

              {/* Quick Stats */}
              {!isLoading && contacts.length > 0 && (
                <div className="bg-white p-4 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>
                      Showing {contacts.length} of {pagination.totalContacts} contacts
                    </span>
                    <span>
                      Page {pagination.currentPage} of {pagination.totalPages}
                    </span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>
              Contact Book App • Built with React + Node.js + SQLite
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
