import React, { useState, useMemo, useRef } from 'react';
import { PortalLayout } from '@/components/PortalLayout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Upload, Download, Eye, X } from 'lucide-react';
import { format } from 'date-fns';
import { useMockData } from '@/hooks/useMockData';
import type { Document } from '@/hooks/useMockData';
import { toast } from 'sonner';
export function DocumentsPage() {
  const { documents, updateData } = useMockData();
  const [uploadModal, setUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState<'Referral' | 'Test Result' | 'Insurance' | 'Other'>('Referral');
  const [notes, setNotes] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const categorizedDocs = useMemo(() => {
    return {
      Referral: documents.filter(d => d.type === 'Referral'),
      'Test Result': documents.filter(d => d.type === 'Test Result'),
      Insurance: documents.filter(d => d.type === 'Insurance'),
      Other: documents.filter(d => d.type === 'Other'),
    };
  }, [documents]);
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };
  const handleUpload = () => {
    if (!selectedFile) {
      toast.error('Please select a file');
      return;
    }
    const newDoc: Document = {
      id: 'doc' + Date.now(),
      name: selectedFile.name,
      type: documentType,
      uploadDate: new Date().toISOString(),
      size: `${Math.round(selectedFile.size / 1024)} KB`,
    };
    updateData({ documents: [...documents, newDoc] });
    toast.success('Document uploaded successfully');
    setUploadModal(false);
    setSelectedFile(null);
    setNotes('');
  };
  const renderDocumentTable = (category: string, docs: Document[]) => (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{category}</h2>
      {docs.length > 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Document Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Upload Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {docs.map(doc => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        {doc.name}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{format(new Date(doc.uploadDate), 'MMM d, yyyy')}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{doc.size}</td>
                    <td className="px-4 py-3 text-sm text-right space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => toast.info('Preview functionality coming soon')}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => toast.success('Download started')}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">No {category.toLowerCase()} documents uploaded</p>
        </div>
      )}
    </div>
  );
  return (
    <PortalLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Medical Documents</h1>
            <p className="text-sm text-gray-500 mt-1">Upload and manage your medical documents</p>
          </div>
          <Button onClick={() => setUploadModal(true)} className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Upload Document
          </Button>
        </div>
        {/* Document Categories */}
        {renderDocumentTable('Referrals', categorizedDocs.Referral)}
        {renderDocumentTable('Test Results', categorizedDocs['Test Result'])}
        {renderDocumentTable('Insurance Documents', categorizedDocs.Insurance)}
        {renderDocumentTable('Other Documents', categorizedDocs.Other)}
      </div>
      {/* Upload Modal */}
      <Dialog open={uploadModal} onOpenChange={setUploadModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
            <DialogDescription>
              Upload a medical document to your patient portal
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Drag and Drop Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileSelect}
                accept=".pdf,.jpg,.jpeg,.png"
              />
              {selectedFile ? (
                <div className="space-y-2">
                  <FileText className="w-12 h-12 text-blue-600 mx-auto" />
                  <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{Math.round(selectedFile.size / 1024)} KB</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFile(null);
                    }}
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                  <p className="text-sm text-gray-600">Drag and drop your file here, or click to browse</p>
                  <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                </div>
              )}
            </div>
            {/* Document Type */}
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Document Type</Label>
              <Select value={documentType} onValueChange={(val) => setDocumentType(val as any)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Referral">Referral</SelectItem>
                  <SelectItem value="Test Result">Test Result</SelectItem>
                  <SelectItem value="Insurance">Insurance</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* Notes */}
            <div>
              <Label htmlFor="notes" className="text-sm font-medium text-gray-700 mb-2 block">Notes (optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional notes about this document"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadModal(false)}>Cancel</Button>
            <Button onClick={handleUpload} disabled={!selectedFile}>Upload</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PortalLayout>
  );
}