import React from "react"

const ContactList = ({contacts, updateContact, updateCallback}) => {
    const onDelete = async (id) => {
        try {
            const options = {
                method : "DELETE"
            }
            const response = await fetch (`http://127.0.0.1:5000/delete_contact/${id}`, options)
            if (response.status === 200) {
                updateCallback()
            } else {
                console.error ("failed to delte")
            }

        } catch(error) {
            alert (error)
        }
    }
    return <div className="p-6 bg-gray-50 min-h-screen">
  <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
    Contacts
  </h2>

  <div className="overflow-x-auto shadow-md rounded-lg">
    <table className="min-w-full border border-gray-200 bg-white">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th className="px-6 py-3 text-left text-sm font-semibold uppercase">First Name</th>
          <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Last Name</th>
          <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Email</th>
          <th className="px-6 py-3 text-left text-sm font-semibold uppercase">Action</th>
        </tr>
      </thead>

      <tbody>
        {contacts.map((contact) => (
          <tr
            key={contact.id}
            className="border-b hover:bg-gray-100 transition duration-200"
          >
            <td className="px-6 py-3 text-gray-700">{contact.firstName}</td>
            <td className="px-6 py-3 text-gray-700">{contact.lastName}</td>
            <td className="px-6 py-3 text-gray-700">{contact.email}</td>
            <td className="px-6 py-3">
              <div className="flex gap-2">
                <button
                  onClick={() => updateContact(contact)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition"
                >
                  Update
                </button>
                <button
                  onClick={() => onDelete(contact.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

}

export default ContactList