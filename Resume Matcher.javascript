<!DOCTYPE html>
<html>
<head>
  <title>Resume Keyword Matcher</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
    }
    textarea {
      width: 100%;
      height: 120px;
      margin-bottom: 10px;
    }
    button {
      margin: 5px 5px 10px 0;
      padding: 8px 15px;
      cursor: pointer;
      border: none;
      background-color: #007BFF;
      color: white;
      border-radius: 5px;
      font-size: 14px;
    }
    button:hover {
      background-color: #0056b3;
    }
    .output {
      margin-top: 15px;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
      background: #f9f9f9;
    }
  </style>
</head>
<body>

  <h2>Resume Keyword Matcher</h2>

  <label for="resume">Paste Your Resume Text:</label>
  <textarea id="resume"></textarea>

  <label for="job">Paste Job Description:</label>
  <textarea id="job"></textarea>

  <button onclick="checkMatch()">Check Match</button>
  <button onclick="clearFields()">Clear</button>

  <div class="output">
    <p><strong>Matching Keywords:</strong> <span id="match"></span></p>
    <p><strong>Missing Keywords:</strong> <span id="missing"></span></p>
  </div>

  <script>
    function checkMatch() {
      let resumeText = document.getElementById("resume").value.toLowerCase();
      let jobText = document.getElementById("job").value.toLowerCase();

      // Extract words and remove duplicates
      let resumeWords = new Set(resumeText.match(/\b\w+\b/g) || []);
      let jobWords = new Set(jobText.match(/\b\w+\b/g) || []);

      let matching = [];
      let missing = [];

      for (let word of jobWords) {
        if (resumeWords.has(word)) {
          matching.push(word);
        } else {
          missing.push(word);
        }
      }

      document.getElementById("match").textContent = matching.join(", ");
      document.getElementById("missing").textContent = missing.join(", ");
    }

    function clearFields() {
      document.getElementById("resume").value = "";
      document.getElementById("job").value = "";
      document.getElementById("match").textContent = "";
      document.getElementById("missing").textContent = "";
    }
  </script>

</body>
</html>
