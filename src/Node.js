const express = require('express');
const { exec } = require('child_process');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.post('/compile', (req, res) => {
  const { code, language } = req.body;
  
  let command;
  
  // Handle Python
  if (language === 'python') {
    command = `python -c "${code}"`;
  }
  
  // Handle JavaScript (Node.js)
  else if (language === 'javascript') {
    command = `node -e "${code}"`;
  }

  // Handle C++
  else if (language === 'cpp') {
    // Write code to a temporary file
    const filename = 'temp_code.cpp';
    const execCompile = `g++ ${filename} -o temp_program && ./temp_program`;
    require('fs').writeFileSync(filename, code);

    command = execCompile;
  }

  // Execute the command
  exec(command, (err, stdout, stderr) => {
    if (err || stderr) {
      return res.json({ output: `Error: ${stderr || err.message}` });
    }
    res.json({ output: stdout });
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
