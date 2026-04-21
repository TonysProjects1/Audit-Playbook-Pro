import { FileText, FileSpreadsheet, File } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { toPng } from 'html-to-image';

interface ExportButtonsProps {
  title?: string;
  targetId?: string;
}

export function ExportButtons({ title = 'Blueprint', targetId = 'playbook-content' }: ExportButtonsProps) {
  
  const handleExportPDF = async () => {
    const element = document.getElementById(targetId) || document.body;
    try {
      // Force element to minimum width to prevent mobile layout squishing during export
      const originalWidth = element.style.width;
      if (element.offsetWidth < 800) {
        element.style.width = '1024px';
      }

      // Generate image with dark background matching the theme
      const imgData = await toPng(element, { 
        quality: 1.0, 
        pixelRatio: 2, 
        backgroundColor: '#0f172a',
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });
      
      // Restore original width
      element.style.width = originalWidth;
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      // Calculate true aspect ratio
      const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      
      // First page
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pageHeight;
      
      // Add new pages if the content overflows
      while (heightLeft > 0) {
        position = heightLeft - imgHeight; // This moves the image up
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`${title.replace(/\s+/g, '_')}_Export.pdf`);
    } catch (error) {
      console.error('Error generating PDF', error);
      // Fallback
      window.print();
    }
  };

  const handleExportCSV = () => {
    const csvContent = "Blueprint Title,Status\n" + title + ",Exported";
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${title.replace(/\s+/g, '_')}_Export.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportDoc = () => {
    const content = `<html><head><meta charset="utf-8"></head><body><h1 style="font-family: sans-serif;">${title} Blueprint</h1><p style="color: #666;">Exported successfully from AuditPlaybook.</p></body></html>`;
    const blob = new Blob(['\ufeff', content], {
        type: 'application/msword'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/\s+/g, '_')}_Export.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button 
        onClick={handleExportPDF}
        className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-rose-500/50 hover:bg-slate-800 text-slate-300 hover:text-rose-400 px-3 py-1.5 rounded-sm transition-colors text-sm font-medium focus:ring-2 focus:ring-rose-500/50 outline-none"
      >
        <FileText className="h-4 w-4" />
        PDF
      </button>
      <button 
        onClick={handleExportCSV}
        className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800 text-slate-300 hover:text-emerald-400 px-3 py-1.5 rounded-sm transition-colors text-sm font-medium focus:ring-2 focus:ring-emerald-500/50 outline-none"
      >
        <FileSpreadsheet className="h-4 w-4" />
        Excel
      </button>
      <button 
        onClick={handleExportDoc}
        className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800 text-slate-300 hover:text-blue-400 px-3 py-1.5 rounded-sm transition-colors text-sm font-medium focus:ring-2 focus:ring-blue-500/50 outline-none"
      >
        <File className="h-4 w-4" />
        Word
      </button>
    </div>
  );
}
