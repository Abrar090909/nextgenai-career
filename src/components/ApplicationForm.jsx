import React, { useState } from "react";
import { db, storage } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    resume: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleResume = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.resume) {
      alert("Please upload a resume.");
      return;
    }

    try {
      const resumeRef = ref(storage, `resumes/${Date.now()}_${formData.resume.name}`);
      await uploadBytes(resumeRef, formData.resume);
      const resumeUrl = await getDownloadURL(resumeRef);

      await addDoc(collection(db, "applications"), {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        resumeUrl,
        status: "pending",
        timestamp: serverTimestamp(),
      });

      alert("Application submitted successfully!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 p-6 rounded-xl text-white">
      <h2 className="text-2xl font-bold mb-4">Apply Now</h2>

      <label>Name</label>
      <input className="w-full p-2 mb-3 bg-gray-700 rounded" 
             name="name" 
             onChange={handleChange}
             required />

      <label>Email</label>
      <input className="w-full p-2 mb-3 bg-gray-700 rounded"
             name="email"
             required
             onChange={handleChange} />

      <label>Role Applying For</label>
      <input className="w-full p-2 mb-3 bg-gray-700 rounded"
             name="role"
             required
             onChange={handleChange} />

      <label>Upload Resume (PDF)</label>
      <input type="file"
             accept="application/pdf"
             className="w-full p-2 mb-4"
             onChange={handleResume}
             required />

      <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg">
        Submit Application
      </button>
    </form>
  );
}
