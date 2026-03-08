import PDFDocument from 'pdfkit-table'
import fs from 'node:fs'

/**
 * Generate a PDF file with all commit summaries grouped by date.
 * @param {Map<string, string>} summaries - Map of summaries grouped by date.
 * @param {string} fileName - Name of the file to be saved
 */
async function savePDFReport(summaries, fileName = 'summary.pdf') {
  const summariesRows = [...summaries.entries()]
  // Create a document
  const doc = new PDFDocument()

  // Pipe its output somewhere, like to a file or HTTP response
  doc.pipe(fs.createWriteStream(fileName))

  await doc.fontSize(10).table({
    title: 'GIT REPORT',
    subtitle: 'Activity summarized and grouped by date',
    headers: [
      { label: 'Date', width: 80 },
      { label: 'Activity', width: 350 },
    ],
    rows: summariesRows,
  })

  // Finalize PDF file
  doc.end()
}

export default savePDFReport
