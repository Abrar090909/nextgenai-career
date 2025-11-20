import React, { useState } from "react";
import { db, storage } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Apply({ jobId }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState(null);

  const submit = async () => {
    let resumeUrl = "";

    if (resume) {
      const fileRef = ref(storage, `applications/${resume.name}`);
      await uploadBytes(fileRef, resume);
      resumeUrl = await getDownloadURL(fileRef);
    }

    await addDoc(collection(db, "applications"), {
      jobId,
      name,
      email,
      resumeUrl,
      createdAt: serverTimestamp()
    });

    alert("Application submitted");
  };

  return (
    <div>
      <h2>Apply for Job</h2>
      <input placeholder="Your name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Your email" onChange={(e) => setEmail(e.target.value)} />
      <input type="file" onChange={(e) => setResume(e.target.files[0])} />
      <button onClick={submit}>Submit</button>
    </div>
  );
}
