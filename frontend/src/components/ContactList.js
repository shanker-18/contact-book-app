import React, { useState } from 'react';
import { Trash2, Mail, Phone, User, Users } from 'lucide-react';
import { ContactListSkeleton } from './Loading';
import ConfirmationModal from './ConfirmationModal';
import PaginationControls from './PaginationControls';

const ContactList = ({ 
  contacts = [], 
  pagination = {}, 
  isLoading = false,
  onDeleteContact,
  onPageChange,
  onItemsPerPageChange,
  isDeletingContact = false
}) => {
  const [contactToDelete, setContactToDelete] = useState(null);

  // Handle delete confirmation
  const handleDeleteClick = (contact) => {
    setContactToDelete(contact);
  };

  const handleDeleteConfirm = async () => {
    if (contactToDelete && onDeleteContact) {
      try {
        await onDeleteContact(contactToDelete.id);
        setContactToDelete(null);
      } catch (error) {
        console.error('Failed to delete contact:', error);
      }
    }
  };

  const handleDeleteCancel = () => {
    setContactToDelete(null);
  };

  // Loading state
  if (isLoading && contacts.length === 0) {
    return (
      <div className="space-y-6">
        <ContactListSkeleton count={5} />
      </div>
    );
  }

  // Empty state
  if (!isLoading && contacts.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No contacts</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by adding your first contact.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Contacts List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
            <Users className="mr-2 text-blue-600" size={20} />
            Contacts
          </h3>
          {pagination.totalContacts && (
            <p className="mt-1 text-sm text-gray-500">
              {pagination.totalContacts} contact{pagination.totalContacts !== 1 ? 's' : ''} total
            </p>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="h-6 w-6 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {contact.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Mail className="h-4 w-4 text-gray-400 mr-2" />
                      <a 
                        href={`mailto:${contact.email}`} 
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Phone className="h-4 w-4 text-gray-400 mr-2" />
                      <a 
                        href={`tel:${contact.phone}`}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleDeleteClick(contact)}
                      disabled={isDeletingContact}
                      className="text-red-600 hover:text-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Delete contact"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden">
          <div className="space-y-1">
            {contacts.map((contact) => (
              <div key={contact.id} className="px-4 py-4 border-b border-gray-200 last:border-b-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-1">
                        {contact.name}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Mail className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                        <a 
                          href={`mailto:${contact.email}`}
                          className="text-blue-600 hover:text-blue-800 transition-colors truncate"
                        >
                          {contact.email}
                        </a>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
                        <a 
                          href={`tel:${contact.phone}`}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <button
                      onClick={() => handleDeleteClick(contact)}
                      disabled={isDeletingContact}
                      className="text-red-600 hover:text-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed p-1"
                      title="Delete contact"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <PaginationControls
        currentPage={pagination.currentPage || 1}
        totalPages={pagination.totalPages || 1}
        totalItems={pagination.totalContacts || 0}
        itemsPerPage={pagination.limit || 10}
        onPageChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
        isLoading={isLoading}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!contactToDelete}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Contact"
        message="Are you sure you want to delete this contact? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
        isLoading={isDeletingContact}
        contactName={contactToDelete?.name}
      />
    </div>
  );
};

export default ContactList;
