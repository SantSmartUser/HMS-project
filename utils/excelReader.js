const XLSX = require('xlsx');

class ExcelReader {

    constructor(path, index) {
        this.path = path;

        // Load workbook
        this.workbook = XLSX.readFile(path);

        // Get sheet name by index
        const sheetName = this.workbook.SheetNames[index];

        // Get sheet object
        this.sheet = this.workbook.Sheets[sheetName];
    }

    getExcelData(row, col) {

        // Convert sheet to 2D array (like Java rows & cells)
        const sheetData = XLSX.utils.sheet_to_json(this.sheet, { header: 1 });

        if (sheetData[row] && sheetData[row][col] !== undefined) {
            return sheetData[row][col].toString();
        }

        return "";
    }
}

module.exports = {ExcelReader };
