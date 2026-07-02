import "./UploadSection.css";
import { uploadConversation } from "../../services/api";
import { useState, useRef } from "react";

function UploadSection() {
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  function handleFileChange(event) {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
    }
  }

  function openFilePicker() {
    fileInputRef.current.click();
  }
    async function handleContinue() {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    try {
      const result = await uploadConversation(file);
      console.log(result);
      alert("File uploaded successfully!");
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    }
  }

  return (
    <section className="upload-section">
      <h2>Upload a Conversation</h2>

      <p>
        Paste your AI conversation or upload an exported chat file.
      </p>

      <textarea
        placeholder="Paste your conversation here..."
        rows="10"
      ></textarea>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.md,.pdf,.docx,.json"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <div className="upload-buttons">
        <button type="button" onClick={openFilePicker}>
          Upload File
          
        </button>

        <button type="button" onClick={handleContinue}>
            Continue
        </button>
      </div>

      {file && (
        <div className="selected-files">
          <h3>Selected File</h3>
          <p>{file.name}</p>
        </div>
      )}
    </section>
  );
}

export default UploadSection;