import { useState , useEffect} from 'react'
import ContactList from './contact'
import ContactForm from './contactForm'
import './App.css'

function App() {
  const [contacts, setContact] = useState([])
  const [isModalOpen , setIsModelOpen] = useState (false)
  const [currentContact , setCurrentContact] = useState({})
  useEffect (
    () => {
      fetchContacts()
    } , []
  )
  const fetchContacts = async () => {
    const response = await fetch ("http://127.0.0.1:5000/contacts")
    const data = await response.json()
    setContact (data.contacts)
    console.log (data.contacts)
  }
  const closeModel = () => {
    setIsModelOpen (false)
    setCurrentContact({})
  }
  const openCreateModel = () => {
    if (!isModalOpen) setIsModelOpen(true)
  } 
const openEditMOdel = (contact) => {
 if (isModalOpen) return
 setCurrentContact (contact)
 setIsModelOpen(true)
}
const onUpdate = () => {
  closeModel()
  fetchContacts()
}
  return (
<>
  {/* Main Container */}
  <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
    {/* Header */}
    <h1 className="text-3xl font-bold text-gray-800 mb-6">📇 Contact Manager</h1>

    {/* Create Contact Button */}
    <div className="w-full max-w-4xl flex justify-end mb-4">
      <button
        onClick={openCreateModel}
        className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      >
        + Create New Contact
      </button>
    </div>

    {/* Contact List Table */}
    <div className="w-full max-w-4xl">
      <ContactList
        contacts={contacts}
        updateContact={openEditMOdel}
        updateCallback={onUpdate}
      />
    </div>
  </div>

  {/* Modal (Form Overlay) */}
  {isModalOpen && (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={closeModel}
          className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-2xl leading-none"
        >
          &times;
        </button>

        {/* Contact Form */}
        <ContactForm
          existingContact={currentContact}
          updateCallback={onUpdate}
        />
      </div>
    </div>
  )}
</>

  )
}

export default App
