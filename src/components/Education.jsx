import { useState } from "react";

function Education() {
  const [edu, setEdu] = useState({ school: "", title: "", date: "" });
  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEdu({ ...edu, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleEdit = () => setIsEditing(true);

  return (
    <div className="bg-white text-black shadow-md rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Educational Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">School Name</label>
            <input
              name="school"
              value={edu.school}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Title of Study</label>
            <input
              name="title"
              value={edu.title}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Date of Study</label>
            <input
              type="date"
              name="date"
              value={edu.date}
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
            <strong>School:</strong> {edu.school}
          </p>
          <p>
            <strong>Title:</strong> {edu.title}
          </p>
          <p>
            <strong>Date:</strong> {edu.date}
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

export default Education;
