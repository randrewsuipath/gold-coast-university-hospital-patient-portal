import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PortalLayout } from '@/components/PortalLayout';
import { Button } from '@/components/ui/button';
import { Calendar, FileText, AlertCircle, CheckCircle, Clock, Upload, CalendarPlus } from 'lucide-react';
import { format } from 'date-fns';
import { useMockData } from '@/hooks/useMockData';
export function DashboardPage() {
  const navigate = useNavigate();
  const { appointments, documents, personalInfo } = useMockData();
  const upcomingAppointments = useMemo(() => {
    return appointments
      .filter(apt => new Date(apt.dateTime) > new Date())
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())
      .slice(0, 3);
  }, [appointments]);
  const pendingActions = useMemo(() => {
    const actions = [];
    if (!personalInfo.medicareNumber) {
      actions.push({ 
        text: 'Add Medicare number', 
        icon: AlertCircle, 
        color: 'red', 
        action: () => navigate('/personal-info') 
      });
    }
    const referralDocs = documents.filter(d => d.type === 'Referral');
    if (referralDocs.length === 0) {
      actions.push({ 
        text: 'Upload referral document', 
        icon: FileText, 
        color: 'yellow', 
        action: () => navigate('/documents') 
      });
    }
    return actions;
  }, [personalInfo, documents, navigate]);
  const stats = [
    { 
      label: 'Next Appointment', 
      value: upcomingAppointments.length > 0 ? format(new Date(upcomingAppointments[0].dateTime), 'MMM d, h:mm a') : 'None scheduled',
      icon: Calendar,
      color: 'blue'
    },
    { 
      label: 'Uploaded Documents', 
      value: documents.length.toString(),
      icon: FileText,
      color: 'teal'
    },
    { 
      label: 'Active Medications', 
      value: personalInfo.medications.filter(m => m.status === 'active').length.toString(),
      icon: Clock,
      color: 'green'
    },
  ];
  return (
    <PortalLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Welcome back to your patient portal</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => navigate('/documents')} className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Upload Document</span>
              <span className="sm:hidden">Upload</span>
            </Button>
            <Button onClick={() => navigate('/appointments')} variant="outline" className="flex items-center gap-2">
              <CalendarPlus className="w-4 h-4" />
              <span className="hidden sm:inline">Book Appointment</span>
              <span className="sm:hidden">Book</span>
            </Button>
          </div>
        </div>
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded ${
                    stat.color === 'blue' ? 'bg-blue-50' :
                    stat.color === 'teal' ? 'bg-teal-50' :
                    stat.color === 'green' ? 'bg-green-50' : 'bg-gray-50'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      stat.color === 'blue' ? 'text-blue-600' :
                      stat.color === 'teal' ? 'text-teal-600' :
                      stat.color === 'green' ? 'text-green-600' : 'text-gray-600'
                    }`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{stat.label}</p>
                    <p className="text-lg font-semibold text-gray-900 mt-0.5 truncate">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Pending Actions */}
        {pendingActions.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Pending Actions</h2>
            <div className="space-y-2">
              {pendingActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    onClick={action.action}
                    className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${
                      action.color === 'red' ? 'bg-red-50 border border-red-200 hover:bg-red-100' :
                      action.color === 'yellow' ? 'bg-yellow-50 border border-yellow-200 hover:bg-yellow-100' :
                      'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${
                        action.color === 'red' ? 'text-red-600' :
                        action.color === 'yellow' ? 'text-yellow-600' : 'text-gray-600'
                      }`} />
                      <span className={`text-sm font-medium ${
                        action.color === 'red' ? 'text-red-900' :
                        action.color === 'yellow' ? 'text-yellow-900' : 'text-gray-900'
                      }`}>{action.text}</span>
                    </div>
                    <span className="text-xs text-gray-500">Click to complete →</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {/* Upcoming Appointments */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Upcoming Appointments</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/appointments')}>View All</Button>
          </div>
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No upcoming appointments</p>
              <Button onClick={() => navigate('/appointments')} variant="outline" size="sm" className="mt-3">
                Book Appointment
              </Button>
            </div>
          )}
        </div>
        {/* Recent Documents */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Recent Documents</h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/documents')}>View All</Button>
          </div>
          {documents.length > 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="space-y-2">
                {documents.slice(0, 3).map(doc => (
                  <div key={doc.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                        <p className="text-xs text-gray-500">{doc.type} • {format(new Date(doc.uploadDate), 'MMM d, yyyy')}</p>
                      </div>
                    </div>
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No documents uploaded yet</p>
              <Button onClick={() => navigate('/documents')} variant="outline" size="sm" className="mt-3">
                Upload Document
              </Button>
            </div>
          )}
        </div>
      </div>
    </PortalLayout>
  );
}