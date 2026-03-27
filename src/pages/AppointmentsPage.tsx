import React, { useState, useMemo } from 'react';
import { PortalLayout } from '@/components/PortalLayout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarIcon, Clock, X } from 'lucide-react';
import { format, setHours, setMinutes } from 'date-fns';
import { useMockData } from '@/hooks/useMockData';
import type { Appointment } from '@/hooks/useMockData';
import { toast } from 'sonner';
export function AppointmentsPage() {
  const { appointments, updateData } = useMockData();
  const [rescheduleModal, setRescheduleModal] = useState<{ open: boolean; appointment: Appointment | null }>({ open: false, appointment: null });
  const [cancelModal, setCancelModal] = useState<{ open: boolean; appointment: Appointment | null }>({ open: false, appointment: null });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [cancelReason, setCancelReason] = useState<string>('');
  const upcomingAppointments = useMemo(() => {
    return appointments
      .filter(apt => apt.status === 'upcoming' && new Date(apt.dateTime) > new Date())
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
  }, [appointments]);
  const pastAppointments = useMemo(() => {
    return appointments
      .filter(apt => apt.status === 'completed' || apt.status === 'cancelled' || new Date(apt.dateTime) <= new Date())
      .sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());
  }, [appointments]);
  const availableTimeSlots = useMemo(() => {
    const slots = [];
    for (let hour = 9; hour < 17; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return slots;
  }, []);
  const handleReschedule = (appointment: Appointment) => {
    setRescheduleModal({ open: true, appointment });
    setSelectedDate(undefined);
    setSelectedTime('');
  };
  const handleCancelOpen = (appointment: Appointment) => {
    setCancelModal({ open: true, appointment });
    setCancelReason('');
  };
  const confirmReschedule = () => {
    if (!rescheduleModal.appointment || !selectedDate || !selectedTime) {
      toast.error('Please select both date and time');
      return;
    }
    const [hours, minutes] = selectedTime.split(':').map(Number);
    const newDateTime = setMinutes(setHours(selectedDate, hours), minutes);
    const updated = appointments.map(apt =>
      apt.id === rescheduleModal.appointment!.id
        ? { ...apt, dateTime: newDateTime.toISOString() }
        : apt
    );
    updateData({ appointments: updated });
    toast.success('Appointment rescheduled successfully');
    setRescheduleModal({ open: false, appointment: null });
  };
  const confirmCancel = () => {
    if (!cancelModal.appointment) return;
    const updated = appointments.map(apt =>
      apt.id === cancelModal.appointment!.id
        ? { ...apt, status: 'cancelled' as const, notes: cancelReason || 'Cancelled by patient' }
        : apt
    );
    updateData({ appointments: updated });
    toast.success('Appointment cancelled');
    setCancelModal({ open: false, appointment: null });
  };
  return (
    <PortalLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Appointments</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your upcoming and past appointments</p>
        </div>
        {/* Upcoming Appointments */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Upcoming Appointments</h2>
          {upcomingAppointments.length > 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {upcomingAppointments.map(apt => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                          {format(new Date(apt.dateTime), 'MMM d, yyyy')}<br />
                          <span className="text-xs text-gray-500">{format(new Date(apt.dateTime), 'h:mm a')}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">{apt.doctor}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{apt.department}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                            {apt.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-right space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleReschedule(apt)}>Reschedule</Button>
                          <Button variant="outline" size="sm" onClick={() => handleCancelOpen(apt)}>Cancel</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No upcoming appointments</p>
            </div>
          )}
        </div>
        {/* Past Appointments */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Past Appointments</h2>
          {pastAppointments.length > 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pastAppointments.map(apt => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                          {format(new Date(apt.dateTime), 'MMM d, yyyy')}<br />
                          <span className="text-xs text-gray-500">{format(new Date(apt.dateTime), 'h:mm a')}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">{apt.doctor}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{apt.department}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                            {apt.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            apt.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {apt.status === 'completed' ? 'Completed' : 'Cancelled'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No past appointments</p>
            </div>
          )}
        </div>
      </div>
      {/* Reschedule Modal */}
      <Dialog open={rescheduleModal.open} onOpenChange={(open) => setRescheduleModal({ open, appointment: null })}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Reschedule Appointment</DialogTitle>
            <DialogDescription>
              Select a new date and time for your appointment with {rescheduleModal.appointment?.doctor}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Select Date</Label>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                className="rounded-md border"
              />
            </div>
            {selectedDate && (
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Select Time</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTimeSlots.map(slot => (
                      <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRescheduleModal({ open: false, appointment: null })}>Cancel</Button>
            <Button onClick={confirmReschedule} disabled={!selectedDate || !selectedTime}>Confirm Reschedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Cancel Modal */}
      <Dialog open={cancelModal.open} onOpenChange={(open) => setCancelModal({ open, appointment: null })}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Cancel Appointment</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your appointment with {cancelModal.appointment?.doctor}?
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="reason" className="text-sm font-medium text-gray-700 mb-2 block">Reason (optional)</Label>
            <Textarea
              id="reason"
              placeholder="Please provide a reason for cancellation"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelModal({ open: false, appointment: null })}>Keep Appointment</Button>
            <Button variant="destructive" onClick={confirmCancel}>Cancel Appointment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PortalLayout>
  );
}