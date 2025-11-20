import React, { useState } from 'react';
import Prism from 'prismjs'; // Import Prism for syntax highlighting
import 'prismjs/themes/prism-tomorrow.css'; // Import a theme for syntax highlighting

const CodeEditor = () => {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);

  // Function to handle code input changes
  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);

    try {
      // Capture console.log output using a temporary function
      const capturedLog = [];
      const originalLog = console.log;

      console.log = (message) => {
        capturedLog.push(message);
      };

      // Try executing the code and capture output
      new Function(newCode)();

      // Join all captured console.log output into a single string
      setOutput(capturedLog.join('\n'));
      setError(null);
      
      // Restore original console.log after execution
      console.log = originalLog;
    } catch (err) {
      setError(err.message); // Display error message if code execution fails
      setOutput(''); // Clear previous output on error
    }
  };

  // Syntax highlighting function using Prism.js
  const highlightSyntax = (code) => {
    return <pre className="language-js"><code dangerouslySetInnerHTML={{ __html: Prism.highlight(code, Prism.languages.javascript, 'javascript') }} /></pre>;
  };

  return (
    <div className="flex p-4 space-x-4">
      {/* Code Textbox */}
      <div className="w-1/2">
        <textarea
          className="w-full h-96 p-4 border-2 border-gray-300 rounded-lg"
          placeholder="Write your JavaScript code here..."
          value={code}
          onChange={handleCodeChange}
        />
      </div>

      {/* Output Box */}
      <div className="w-1/2 bg-gray-100 p-4 border-2 border-gray-300 rounded-lg">
        {error ? (
          <div className="text-red-600">
            <strong>Error:</strong> {error}
          </div>
        ) : (
          <div>
            <strong>Output:</strong>
            <pre>{output}</pre> {/* Display output */}
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeEditor;
