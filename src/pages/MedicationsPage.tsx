import React, { useState } from 'react';
import { PortalLayout } from '@/components/PortalLayout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pill, Plus, Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { useMockData } from '@/hooks/useMockData';
import type { Medication } from '@/hooks/useMockData';
import { toast } from 'sonner';
export function MedicationsPage() {
  const { personalInfo, updateData } = useMockData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    prescribingDoctor: '',
    startDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'discontinued',
  });
  const handleAdd = () => {
    setEditingMed(null);
    setFormData({
      name: '',
      dosage: '',
      frequency: '',
      prescribingDoctor: '',
      startDate: new Date().toISOString().split('T')[0],
      status: 'active',
    });
    setModalOpen(true);
  };
  const handleEdit = (med: Medication) => {
    setEditingMed(med);
    setFormData({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      prescribingDoctor: med.prescribingDoctor,
      startDate: new Date(med.startDate).toISOString().split('T')[0],
      status: med.status,
    });
    setModalOpen(true);
  };
  const handleSave = () => {
    try {
      if (!formData.name || !formData.dosage || !formData.frequency || !formData.prescribingDoctor) {
        toast.error('Please fill in all required fields');
        return;
      }
      const newMed: Medication = {
        id: editingMed?.id || 'med' + Date.now(),
        name: formData.name,
        dosage: formData.dosage,
        frequency: formData.frequency,
        prescribingDoctor: formData.prescribingDoctor,
        startDate: new Date(formData.startDate).toISOString(),
        status: formData.status,
      };
      const updatedMeds = editingMed
        ? personalInfo.medications.map(m => m.id === editingMed.id ? newMed : m)
        : [...personalInfo.medications, newMed];
      updateData({ personalInfo: { ...personalInfo, medications: updatedMeds } });
      toast.success(editingMed ? 'Medication updated' : 'Medication added');
      setModalOpen(false);
    } catch (err) {
      console.error('Failed to save medication:', err);
      toast.error('Failed to save medication');
    }
  };
  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to remove this medication?')) return;
    try {
      const updatedMeds = personalInfo.medications.filter(m => m.id !== id);
      updateData({ personalInfo: { ...personalInfo, medications: updatedMeds } });
      toast.success('Medication removed');
    } catch (err) {
      console.error('Failed to delete medication:', err);
      toast.error('Failed to remove medication');
    }
  };
  const handleToggleStatus = (med: Medication) => {
    try {
      const newStatus = med.status === 'active' ? 'discontinued' : 'active';
      const updatedMeds = personalInfo.medications.map(m =>
        m.id === med.id ? { ...m, status: newStatus } : m
      );
      updateData({ personalInfo: { ...personalInfo, medications: updatedMeds } });
      toast.success(`Medication marked as ${newStatus}`);
    } catch (err) {
      console.error('Failed to toggle medication status:', err);
      toast.error('Failed to update medication status');
    }
  };
  const activeMeds = personalInfo.medications.filter(m => m.status === 'active');
  const discontinuedMeds = personalInfo.medications.filter(m => m.status === 'discontinued');
  return (
    <PortalLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Medications</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your current and past medications</p>
          </div>
          <Button onClick={handleAdd} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Medication
          </Button>
        </div>
        {/* Active Medications */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Active Medications</h2>
          {activeMeds.length > 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medication</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Frequency</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prescribing Doctor</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {activeMeds.map(med => (
                      <tr key={med.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{med.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{med.dosage}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{med.frequency}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{med.prescribingDoctor}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{format(new Date(med.startDate), 'MMM d, yyyy')}</td>
                        <td className="px-4 py-3 text-sm text-right space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(med)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleToggleStatus(med)}>
                            Discontinue
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(med.id)}>
                            <Trash2 className="w-4 h-4" />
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
              <Pill className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No active medications</p>
              <Button onClick={handleAdd} variant="outline" size="sm" className="mt-3">
                Add Medication
              </Button>
            </div>
          )}
        </div>
        {/* Discontinued Medications */}
        {discontinuedMeds.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Discontinued Medications</h2>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medication</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Frequency</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prescribing Doctor</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {discontinuedMeds.map(med => (
                      <tr key={med.id} className="hover:bg-gray-50 opacity-60">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{med.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{med.dosage}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{med.frequency}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{med.prescribingDoctor}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{format(new Date(med.startDate), 'MMM d, yyyy')}</td>
                        <td className="px-4 py-3 text-sm text-right space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => handleToggleStatus(med)}>
                            Reactivate
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(med.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingMed ? 'Edit Medication' : 'Add Medication'}</DialogTitle>
            <DialogDescription>
              {editingMed ? 'Update medication details' : 'Add a new medication to your list'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="name" className="text-sm font-medium text-gray-700">Medication Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Metformin"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="dosage" className="text-sm font-medium text-gray-700">Dosage</Label>
              <Input
                id="dosage"
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                placeholder="e.g., 500mg"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="frequency" className="text-sm font-medium text-gray-700">Frequency</Label>
              <Input
                id="frequency"
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                placeholder="e.g., Twice daily"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="doctor" className="text-sm font-medium text-gray-700">Prescribing Doctor</Label>
              <Input
                id="doctor"
                value={formData.prescribingDoctor}
                onChange={(e) => setFormData({ ...formData, prescribingDoctor: e.target.value })}
                placeholder="e.g., Dr. Smith"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="startDate" className="text-sm font-medium text-gray-700">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="status" className="text-sm font-medium text-gray-700">Status</Label>
              <Select value={formData.status} onValueChange={(val: 'active' | 'discontinued') => setFormData({ ...formData, status: val })}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="discontinued">Discontinued</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingMed ? 'Update' : 'Add'} Medication</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PortalLayout>
  );
}