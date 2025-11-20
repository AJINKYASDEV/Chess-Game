export const highlightSyntax = (code) => {
    // Simulate highlighting of the code.
    // You can integrate any syntax highlighter here, for example using `highlight.js`
    return code.split('\n').map((line, index) => {
      if (line.includes('error')) {  // Simulating an error check.
        return <div key={index} className="text-red-600 bg-yellow-100">{line}</div>;
      }
      return <div key={index} className="text-green-600">{line}</div>;
    });
  };
  