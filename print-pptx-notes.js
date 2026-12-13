//const pptx2json = require('pptx2json');
const fs = require('fs');

// Get the command line arguments
const args = process.argv.slice(2);

// Check that the user provided a file name
if (args.length === 0) {
  console.error('Please provide the file name of the PowerPoint presentation as a command line argument.');
  process.exit(1);
}

// Get the file name from the command line arguments
const pptxPath = args[0];

// Check that the file exists
if (!fs.existsSync(pptxPath)) {
  console.error(`The file ${pptxPath} does not exist.`);
  process.exit(1);
}

//const pptx2json = new PPTX2Json();

// Load the PowerPoint presentation from the file system
//const pptxData = fs.readFileSync(pptxPath);

const pptx2json = new PPTX2Json();
const json =  pptx2json.toJson(testPPTX);

console.log(json);

// Extract the notes from each slide
const presentation = pptx2json.parse(pptxData);
for (let i = 0; i < presentation.slides.length; i++) {
  console.log(`Notes for slide ${i + 1}:`);
  console.log(presentation.slides[i].notes);
}
