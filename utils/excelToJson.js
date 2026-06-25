const xlsx = require("xlsx");
const fs = require("fs");
const path = require("path");

function excelToJson(filePath, sheetName) {
  const workbook = xlsx.readFile("D:/HMSplaywrightframework/TestData/testdata.xlsx");
  const worksheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json(worksheet);
}

// Optional: write JSON to file
function writeJsonFromExcel(excelPath, sheetName, outputPath) {
  const data = excelToJson(excelPath, sheetName);
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
  return data;
}

module.exports = { excelToJson, writeJsonFromExcel };
