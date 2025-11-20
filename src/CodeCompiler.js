import React, { useState, useEffect } from "react";
import snippets from "./snippets.json";
import confetti from 'canvas-confetti';// Import the snippets JSON


const generateRandomHtmlSnippet = () => {
  const snippetCount = Math.floor(Math.random() * 3) + 1; // 1 to 4 snippets
  return snippets
    .sort(() => 0.5 - Math.random()) // Shuffle snippets
    .slice(0, snippetCount) // Pick the first `snippetCount` snippets
    .join("\n"); // Combine them into a single string
};

const CodeCompiler = () => {
  const [generatedCode, setGeneratedCode] = useState("");
  const [remainingCode, setRemainingCode] = useState(""); // Tracks the remaining placeholder
  const [userInput, setUserInput] = useState("");
  const [suggestions, setSuggestions] = useState([]); // New state for suggestions
  const [output, setOutput] = useState("");
  const [currentTime, setCurrentTime] = useState(""); // State to store the current time

  const triggerConfettiBlast = () => {
    const count = 800;
    const defaults = {
      origin: { x: 0.5, y: 0.5 }, // Dead center of the screen
      gravity: 0.5, // Slower gravity for a gentle fall
    };
  
    function fire(particleRatio, opts) {
      confetti(
        Object.assign({}, defaults, opts, {
          particleCount: Math.floor(count * particleRatio),
          ticks: 500, // Duration in ticks (increased to extend particle life)
        })
      );
    }
  
    // Function to shoot shapes and emojis with custom defaults
    const shoot = () => {
      const emojiDefaults = {
        spread: 360,
        ticks: 100,
        gravity: 0,
        decay: 0.94,
        startVelocity: 30,
      };
  
      // Confetti with shapes (circle and square)
      confetti({
        ...emojiDefaults,
        particleCount: 30,
        scalar: 1.2,
        shapes: ["circle", "square"],
        colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a", "#FFC0CB"],
      });
  
      // Confetti with custom emojis using "text" shape
      confetti({
        ...emojiDefaults,
        particleCount: 20,
        scalar: 2,
        shapes: ["text"], // Use "text" shape to display emojis
        text: ["🦄", "🌈"], // Emojis to display
        colors: ["#ffde00", "#f7a500", "#ff64b4"], // Optional colors for the emojis
      });
    };
  
    // Initial explosion with Line and Polygon shapes
    fire(0.4, {
      spread: 360,
      startVelocity: 60,
      decay: 0.94,
      shapes: ["line", "polygon"],
    });
  
    setTimeout(() => {
      // Second explosion with emojis
      shoot();
    }, 800);
  
    setTimeout(() => {
      // Third explosion with a mix of shapes, emojis, and colors
      fire(0.5, {
        spread: 360,
        startVelocity: 40,
        decay: 0.94,
        scalar: 1.2,
        shapes: ["line", "polygon"],
      });
      shoot(); // Another emoji shoot
    }, 1600);
  
    // Additional sequential emoji shoots for layered effect
    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
  };    

  useEffect(() => {
    const code = generateRandomHtmlSnippet();
    setGeneratedCode(code);
    setRemainingCode(code);
  }, []);

  useEffect(() => {
    // Function to update the time every second
    const updateTime = () => {
      const time = new Date().toLocaleTimeString();
      setCurrentTime(time);
    };

    // Update the time every second
    const timeInterval = setInterval(updateTime, 1000);

    // Clear the interval when the component is unmounted
    return () => clearInterval(timeInterval);
  }, []);

  const handleInputChange = (e) => {
    const input = e.target.value;
    setUserInput(input);

    let inputSuggestions = [];
    let updatedRemainingCode = generatedCode;

    // Split the generated code into lines for comparison
    // const generatedLines = generatedCode.split("\n");

    // Track the current line and position in the remaining code
    let currentLine = 1;
    let currentCharIndex = 0;

    // Loop through user input to check for errors
    for (let i = 0; i < input.length; i++) {
      const userChar = input[i];
      const generatedChar = generatedCode[i];

      if (generatedChar === "\n") {
        currentLine++; // Increment the line count at newline characters
        currentCharIndex = 0; // Reset the character index for the new line
      }

      if (userChar === generatedChar) {
        // Remove correctly typed characters from remainingCode
        updatedRemainingCode = updatedRemainingCode.substring(1);
      } else {
        // Add suggestions for incorrect characters with line number and position
        inputSuggestions.push({
          position: currentCharIndex + 1,
          line: currentLine,
          wrong: userChar,
          suggestion: generatedChar,
        });
      }

      currentCharIndex++; // Increment the character index
    }

    setRemainingCode(updatedRemainingCode);
    setSuggestions(inputSuggestions);

    // Check if the input matches the generated code
    if (input === generatedCode) {
      setOutput(input); // Display the exact input if it's correct
      triggerConfettiBlast(); // Trigger confetti animation on success
    } else {
      setOutput(""); // Hide output if the code is incorrect
    }
  };

  const handleAutoGenerate = () => {
    const code = generateRandomHtmlSnippet();
    setGeneratedCode(code);
    setRemainingCode(code);
    setUserInput("");
    setSuggestions([]);
    setOutput("");
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-b from-blue-50 to-white shadow-lg rounded-lg mt-10">
      <h1 className="text-3xl font-extrabold text-blue-600 text-center mb-6">
        HTML Code Compiler
      </h1>

      {/* Auto Button */}
      <div className="text-center mb-6">
        <button
          onClick={handleAutoGenerate}
          className="bg-blue-500 text-white py-2 px-6 rounded-md hover:bg-blue-600 transition duration-300"
        >
          Auto
        </button>
      </div>

      {/* Generated Code */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">
          Generated Code:
        </h2>
        <pre
          className="p-4 bg-gray-100 border border-gray-300 rounded-md text-sm font-mono text-gray-800 overflow-auto shadow"
          style={{ userSelect: "none" }} // Disable text selection
          onCopy={(e) => e.preventDefault()} // Prevent copying explicitly
        >
          {generatedCode.split("\n").map((line, index) => (
            <div key={index}>
              <span className="text-gray-500 mr-2">{index + 1}</span>
              {line}
            </div>
          ))}
        </pre>
      </div>

      {/* Suggestions */}
      <div>
        {suggestions.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">
              Suggestions:
            </h2>
            <div className="bg-gray-100 border border-gray-300 rounded-md p-4 text-sm text-gray-800">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="mb-2">
                  <p className="text-red-600">
                    Mistake at line {suggestion.line}, position{" "}
                    {suggestion.position}:{" "}
                    <span className="font-mono">{suggestion.wrong}</span>
                  </p>
                  <p className="text-green-600">
                    Correct version:{" "}
                    <span className="font-mono">{suggestion.suggestion}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User Input */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">
          Type the Code:
        </h2>
        <div className="relative">
          <textarea
            className={`w-full h-48 pl-12 p-4 text-sm font-mono border rounded-md shadow ${
              suggestions.length > 0
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-gray-50"
            } focus:outline-none focus:ring-2 ${
              suggestions.length > 0
                ? "focus:ring-red-400"
                : "focus:ring-blue-400"
            }`}
            placeholder={remainingCode} // Dynamic placeholder showing remaining code
            value={userInput}
            onChange={handleInputChange}
            style={{ resize: "none" }}
          />
          {/* Line Numbers */}
          <div className="absolute top-0 left-0 pl-2 pt-4 text-gray-500 text-sm font-mono">
            {generatedCode.split("\n").map((_, index) => (
              <div key={index}>{index + 1}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Output */}
      <div>
        <h2 className="text-xl font-semibold text-gray-700 mb-3">Output:</h2>
        <div className="bg-gray-200 p-4 border rounded-lg shadow-md">
          <div className="border-t-4 border-blue-500 rounded-t-lg bg-white">
            
            {/* Tabs section */}
            <div className="flex items-center space-x-2 py-1 px-2 border-b">
              {/* Tab on the left */}
              <div className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <div className="flex-grow text-center text-sm font-semibold text-gray-600 rounded-md px-4 py-2 border bg-white shadow-md mx-2">Tab 1
                <button className="text-gray-600 text-xs p-2 rounded-full hover:bg-gray-300" title="Close">
                  X
                </button>
                </div>
              </div>

              {/* Spacer between left and right */}
              <div className="flex-grow"></div>

              {/* Minimize, Maximize, Close buttons */}
              <div className="flex space-x-2">
                <button className="text-gray-600 text-xs p-2 rounded-full hover:bg-gray-300" title="Minimize">
                  __
                </button>
                <button className="text-gray-600 text-xs p-2 rounded-full hover:bg-gray-300" title="Maximize">
                  ⬜
                </button>
                <button className="text-gray-600 text-xs p-2 rounded-full hover:bg-gray-300" title="Close">
                  X
                </button>
              </div>
            </div>

            {/* Browser Title Bar */}
            <div className="flex justify-between items-center p-2">
              {/* Left Icons (Reload and Home) */}
              <div className="flex space-x-4">
                <button className="text-gray-600" title="Reload">
                  ↻ Reload
                </button>
                <button className="text-gray-600" title="Home">
                  🏠 Home
                </button>
              </div>

              {/* Browser Link (Inside a rounded rectangle) */}
              <div
                className="flex-grow text-center text-sm font-semibold text-gray-600 rounded-md px-4 py-2 border bg-white shadow-md mx-2"
                style={{
                  maxWidth: "500px",
                  boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
                }}
              >
                {`browser://index.html`}
              </div>

              {/* Right Icons (Link and User) */}
              <div className="flex space-x-4">
                <button className="text-gray-600" title="Link">
                  🔗 Link
                </button>
                <button className="text-gray-600" title="User">
                  👤 User
                </button>
              </div>
            </div>

            {/* Time Display on the Right */}
            <div className="absolute right-2 top-2 text-xs font-mono text-gray-600">
              {currentTime}
            </div>
          </div>

          {/* Frame for content */}
          <div
            className="p-4 bg-white border border-gray-300 rounded-b-lg relative"
            style={{ height: "300px" }}
          >
            {output ? (
              <div
                className="overflow-auto"
                dangerouslySetInnerHTML={{ __html: output }}
              />
            ) : (
              <div className="text-center text-gray-500">Start typing to see the output...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeCompiler;
