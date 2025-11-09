import { useState } from "react";

function Experience() {
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });
  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExp({ ...exp, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleEdit = () => setIsEditing(true);

  return (
    <div className="bg-white text-black shadow-md rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Practical Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Company Name</label>
            <input
              name="company"
              value={exp.company}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Position Title</label>
            <input
              name="position"
              value={exp.position}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">
              Main Responsibilities
            </label>
            <textarea
              name="responsibilities"
              value={exp.responsibilities}
              onChange={handleChange}
              className="w-full border border-gray-400 rounded-lg p-2"
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium">From</label>
              <input
                type="date"
                name="from"
                value={exp.from}
                onChange={handleChange}
                className="w-full border border-gray-400 rounded-lg p-2"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium">Until</label>
              <input
                type="date"
                name="until"
                value={exp.until}
                onChange={handleChange}
                className="w-full border border-gray-400 rounded-lg p-2"
              />
            </div>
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
            <strong>Company:</strong> {exp.company}
          </p>
          <p>
            <strong>Position:</strong> {exp.position}
          </p>
          <p>
            <strong>Responsibilities:</strong> {exp.responsibilities}
          </p>
          <p>
            <strong>From:</strong> {exp.from}
          </p>
          <p>
            <strong>Until:</strong> {exp.until}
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

export default Experience;
