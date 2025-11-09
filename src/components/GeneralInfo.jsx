import { useState } from "react";

function GeneralInfo() {
  const [info, setInfo] = useState({ name: "", email: "", phone: "" });
  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleEdit = () => setIsEditing(true);

  return (
    <div className="bg-white text-black shadow-md rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">General Information</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              name="name"
              value={info.name}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              name="email"
              value={info.email}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Phone</label>
            <input
              name="phone"
              value={info.phone}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <button
            type="submit"
            className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Submit
          </button>
        </form>
      ) : (
        <div className="space-y-2">
          <p>
            <strong>Name:</strong> {info.name}
          </p>
          <p>
            <strong>Email:</strong> {info.email}
          </p>
          <p>
            <strong>Phone:</strong> {info.phone}
          </p>
          <button
            onClick={handleEdit}
            className="mt-3 bg-yellow-400 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg"
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default GeneralInfo;
