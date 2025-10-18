function generatePyramid() {
      const levels = parseInt(document.getElementById('levels').value);
      let output = "";
      for (let i = 0; i < levels; i++) {
        const spaces = " ".repeat(levels - i - 1);
        const hashes = "#".repeat( i + 1);
        output += spaces + hashes + "\n";
      }
      document.getElementById('pyramidOutput').textContent = output;
    }
