import React, { useState } from "react";

const EditProfileModal = ({ user, onClose, onSave }) => {
  const [form, setForm] = useState({
    full_name: user.full_name || "",
    role: user.role || "",
    bio: user.bio || "",
    country: user.country || "",
    skills: user.skills || [],
    github_url: user.github_url || "",
    linkedin_url: user.linkedin_url || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSkillsChange = (e) => {
    setForm({ ...form, skills: e.target.value.split(",") });
  };

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-[999] backdrop-blur-sm">
      <div className="bg-[#2A2A2D] border border-[#3A3A3C] p-6 rounded-xl w-[90%] max-w-lg shadow-2xl text-white">

        {/* Title */}
        <h2 className="text-2xl font-bold mb-5 text-white">Edit Profile</h2>

        <div className="space-y-4">
          {/* Input */}
          <input
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />

          <input
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Role"
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />

          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Bio"
            rows={3}
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />

          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="Country"
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />

          <input
            name="skills"
            value={form.skills.join(",")}
            onChange={handleSkillsChange}
            placeholder="Skills (comma separated)"
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />

          <input
            name="github_url"
            value={form.github_url}
            onChange={handleChange}
            placeholder="GitHub URL"
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />

          <input
            name="linkedin_url"
            value={form.linkedin_url}
            onChange={handleChange}
            placeholder="LinkedIn URL"
            className="w-full p-3 rounded-lg bg-[#1A1A1C] border border-[#3A3A3C] focus:border-[#FFA116] outline-none"
          />
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="
              px-4 py-2 rounded-lg 
              bg-[#3A3A3C] hover:bg-[#4A4A4D] 
              transition text-white
            "
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="
              px-4 py-2 rounded-lg 
              bg-[#FFA116] hover:bg-[#ff8f00] 
              transition text-black font-semibold
            "
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
