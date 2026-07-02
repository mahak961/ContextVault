import { useState } from "react";
import "./ExtractionOptions.css";

function ExtractionOptions() {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const extractionOptions = [
    "Full Summary",
    "Code Snippets",
    "Visual Extraction",
    "Flashcards",
    "Mind Map",
    "Resources",
  ];

  function handleOptionChange(option) {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(
        selectedOptions.filter((item) => item !== option)
      );
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  }

  return (
    <section className="extract-options">
      <h2>Choose what to generate</h2>

      <p>
        Select one or more outputs that you want ContextVault to generate.
      </p>

      <div className="options-grid">
        {extractionOptions.map((option) => (
          <label key={option} className="option-card">
            <input
              type="checkbox"
              checked={selectedOptions.includes(option)}
              onChange={() => handleOptionChange(option)}
            />
            {option}
          </label>
        ))}
      </div>

      <button
        className="generate-btn"
        onClick={() => console.log(selectedOptions)}
      >
        Generate
      </button>
    </section>
  );
}

export default ExtractionOptions;