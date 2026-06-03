import Papa from 'papaparse';
import type { BulkCSVRow } from '@/types';

export function parseCSV(file: File): Promise<BulkCSVRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<BulkCSVRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
}

export function downloadSampleCSV() {
  const sample = [
    { name: 'Alice Johnson', course: 'Web Development Bootcamp', date: '2024-12-01', email: 'alice@example.com' },
    { name: 'Bob Smith', course: 'Web Development Bootcamp', date: '2024-12-01', email: 'bob@example.com' },
    { name: 'Carol White', course: 'Web Development Bootcamp', date: '2024-12-01', email: 'carol@example.com' },
  ];
  const csv = Papa.unparse(sample);
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'certifypro_sample.csv';
  link.click();
  URL.revokeObjectURL(url);
}
