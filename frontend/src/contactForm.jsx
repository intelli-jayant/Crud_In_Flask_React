import { useState } from "react"

const ContactForm = ({existingContact = {}, updateCallback}) => {
    const [firstName , setFirstName] = useState (existingContact.firstName || "");
    const [lastName , setlastName] = useState (existingContact.lastName || "");
    const [email , setEmail] = useState (existingContact.email || "");
    const updating = Object.entries (existingContact).length !== 0
    const onSubmit = async (e) => {
        e.preventDefault ()
        const data = {
            firstName,lastName,email
        }
        const url = "http://127.0.0.1:5000/" + (updating ? `update_contact/${existingContact.id}` : "create_contact")
        const options = {
            method : updating ? "PATCH" : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body :JSON.stringify(data)
        }
        const response = await fetch (url , options)
        if (response.status !== 201 && response.status !== 200) {
            const data = await response.json()
            alert (data.message)
        } else {
            updateCallback ()
        } 

       
    }
    return (
       <form
  onSubmit={onSubmit}
  className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
>
  <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
    {updating ? "Update Contact" : "Create New Contact"}
  </h3>

  {/* First Name */}
  <div>
    <label
      htmlFor="firstName"
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      First Name
    </label>
    <input
      type="text"
      id="firstName"
      value={firstName}
      onChange={(e) => setFirstName(e.target.value)}
      placeholder="Enter first name"
      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  {/* Last Name */}
  <div>
    <label
      htmlFor="lastName"
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      Last Name
    </label>
    <input
      type="text"
      id="lastName"
      value={lastName}
      onChange={(e) => setlastName(e.target.value)}
      placeholder="Enter last name"
      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  {/* Email */}
  <div>
    <label
      htmlFor="email"
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      Email
    </label>
    <input
      type="email"
      id="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter email address"
      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  {/* Submit Button */}
  <button
    type="submit"
    className={`w-full py-2 mt-4 rounded-lg text-white font-medium transition ${
      updating
        ? "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400"
        : "bg-blue-600 hover:bg-blue-700 focus:ring-blue-400"
    } focus:outline-none focus:ring-2`}
  >
    {updating ? "Update Contact" : "Create Contact"}
  </button>
</form>

    )

}

export default ContactForm