import { useState, useEffect } from 'react';
import { addDays } from 'date-fns';
export interface Appointment {
  id: string;
  dateTime: string;
  doctor: string;
  department: string;
  type: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}
export interface Document {
  id: string;
  name: string;
  type: 'Referral' | 'Test Result' | 'Insurance' | 'Other';
  uploadDate: string;
  size: string;
  url?: string;
}
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  prescribingDoctor: string;
  startDate: string;
  status: 'active' | 'discontinued';
}
export interface PersonalInfo {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  suburb: string;
  postcode: string;
  state: string;
  medicareNumber: string;
  medicareExpiry: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  allergies: string[];
  bloodType: string;
  medications: Medication[];
}
const seedData = () => {
  const now = new Date();
  return {
    appointments: [
      {
        id: 'apt1',
        dateTime: addDays(now, 3).toISOString(),
        doctor: 'Dr. Sarah Chen',
        department: 'Cardiology',
        type: 'Follow-up',
        status: 'upcoming' as const,
      },
      {
        id: 'apt2',
        dateTime: addDays(now, 7).toISOString(),
        doctor: 'Dr. Michael Roberts',
        department: 'General Practice',
        type: 'Check-up',
        status: 'upcoming' as const,
      },
      {
        id: 'apt3',
        dateTime: addDays(now, -14).toISOString(),
        doctor: 'Dr. Emily Thompson',
        department: 'Pathology',
        type: 'Blood Test',
        status: 'completed' as const,
      },
    ],
    documents: [
      {
        id: 'doc1',
        name: 'Cardiology Referral.pdf',
        type: 'Referral' as const,
        uploadDate: addDays(now, -5).toISOString(),
        size: '245 KB',
      },
      {
        id: 'doc2',
        name: 'Blood Test Results.pdf',
        type: 'Test Result' as const,
        uploadDate: addDays(now, -12).toISOString(),
        size: '156 KB',
      },
    ],
    personalInfo: {
      firstName: 'John',
      lastName: 'Smith',
      dateOfBirth: '1985-06-15',
      gender: 'Male',
      phone: '0412 345 678',
      email: 'john.smith@email.com',
      address: '123 Main Street',
      suburb: 'Southport',
      postcode: '4215',
      state: 'QLD',
      medicareNumber: '2123 45678 9',
      medicareExpiry: '2025-12',
      emergencyContactName: 'Jane Smith',
      emergencyContactPhone: '0423 456 789',
      emergencyContactRelation: 'Spouse',
      allergies: ['Penicillin', 'Peanuts'],
      bloodType: 'O+',
      medications: [
        {
          id: 'med1',
          name: 'Metformin',
          dosage: '500mg',
          frequency: 'Twice daily',
          prescribingDoctor: 'Dr. Michael Roberts',
          startDate: addDays(now, -90).toISOString(),
          status: 'active' as const,
        },
        {
          id: 'med2',
          name: 'Lisinopril',
          dosage: '10mg',
          frequency: 'Once daily',
          prescribingDoctor: 'Dr. Sarah Chen',
          startDate: addDays(now, -60).toISOString(),
          status: 'active' as const,
        },
      ],
    },
  };
};
export function useMockData() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem('gcuh_patient_data');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setAppointments(data.appointments || []);
        setDocuments(data.documents || []);
        setPersonalInfo(data.personalInfo || null);
      } catch (err) {
        console.error('Failed to parse stored data:', err);
        const initial = seedData();
        localStorage.setItem('gcuh_patient_data', JSON.stringify(initial));
        setAppointments(initial.appointments);
        setDocuments(initial.documents);
        setPersonalInfo(initial.personalInfo);
      }
    } else {
      const initial = seedData();
      localStorage.setItem('gcuh_patient_data', JSON.stringify(initial));
      setAppointments(initial.appointments);
      setDocuments(initial.documents);
      setPersonalInfo(initial.personalInfo);
    }
  }, []);
  const updateData = (updates: Partial<{ appointments: Appointment[]; documents: Document[]; personalInfo: PersonalInfo }>) => {
    try {
      const current = JSON.parse(localStorage.getItem('gcuh_patient_data') || '{}');
      const updated = { ...current, ...updates };
      localStorage.setItem('gcuh_patient_data', JSON.stringify(updated));
      if (updates.appointments) setAppointments(updates.appointments);
      if (updates.documents) setDocuments(updates.documents);
      if (updates.personalInfo) setPersonalInfo(updates.personalInfo);
    } catch (err) {
      console.error('Failed to update data:', err);
    }
  };
  return {
    appointments,
    documents,
    personalInfo: personalInfo || seedData().personalInfo,
    updateData,
  };
}