const { PDFDocument } = require('pdf-lib')
const mime = require('mime-types')
const path = require('path')
const fs = require('fs')

async function analyseFile(filePath) {
    let pageCount = 1, hasColor = false
    if (path.extname(filePath).toLowerCase() === '.pdf') {
        const doc = await PDFDocument.load(fs.readFileSync(filePath))
        pageCount = doc.pageCount
    }
    return { pageCount, hasColor }
}