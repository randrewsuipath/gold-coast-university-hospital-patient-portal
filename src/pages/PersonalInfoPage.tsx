import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PortalLayout } from '@/components/PortalLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, X } from 'lucide-react';
import { useMockData } from '@/hooks/useMockData';
import { toast } from 'sonner';
const personalInfoSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Gender is required'),
  phone: z.string().min(10, 'Valid phone number required'),
  email: z.string().email('Valid email required'),
  address: z.string().min(1, 'Address is required'),
  suburb: z.string().min(1, 'Suburb is required'),
  postcode: z.string().min(4, 'Valid postcode required'),
  state: z.string().min(1, 'State is required'),
  medicareNumber: z.string().optional(),
  medicareExpiry: z.string().optional(),
  emergencyContactName: z.string().min(1, 'Emergency contact name required'),
  emergencyContactPhone: z.string().min(10, 'Valid emergency contact phone required'),
  emergencyContactRelation: z.string().min(1, 'Relationship required'),
  allergies: z.string().optional(),
  bloodType: z.string().optional(),
});
type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
export function PersonalInfoPage() {
  const { personalInfo, updateData } = useMockData();
  const { register, handleSubmit, formState: { errors, isDirty }, setValue, watch } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: personalInfo.firstName,
      lastName: personalInfo.lastName,
      dateOfBirth: personalInfo.dateOfBirth,
      gender: personalInfo.gender,
      phone: personalInfo.phone,
      email: personalInfo.email,
      address: personalInfo.address,
      suburb: personalInfo.suburb,
      postcode: personalInfo.postcode,
      state: personalInfo.state,
      medicareNumber: personalInfo.medicareNumber,
      medicareExpiry: personalInfo.medicareExpiry,
      emergencyContactName: personalInfo.emergencyContactName,
      emergencyContactPhone: personalInfo.emergencyContactPhone,
      emergencyContactRelation: personalInfo.emergencyContactRelation,
      allergies: personalInfo.allergies.join(', '),
      bloodType: personalInfo.bloodType,
    },
  });
  const onSubmit = (data: PersonalInfoFormData) => {
    try {
      const allergiesArray = data.allergies ? data.allergies.split(',').map(a => a.trim()).filter(Boolean) : [];
      const updated = {
        ...personalInfo,
        ...data,
        allergies: allergiesArray,
      };
      updateData({ personalInfo: updated });
      toast.success('Personal information updated successfully');
    } catch (err) {
      console.error('Failed to update personal info:', err);
      toast.error('Failed to update information');
    }
  };
  const genderValue = watch('gender');
  const stateValue = watch('state');
  const bloodTypeValue = watch('bloodType');
  return (
    <PortalLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Personal Information</h1>
          <p className="text-sm text-gray-500 mt-1">Update your personal details and medical information</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Demographics Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Demographics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</Label>
                <Input id="firstName" {...register('firstName')} className="mt-1" />
                {errors.firstName && <p className="text-xs text-red-600 mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</Label>
                <Input id="lastName" {...register('lastName')} className="mt-1" />
                {errors.lastName && <p className="text-xs text-red-600 mt-1">{errors.lastName.message}</p>}
              </div>
              <div>
                <Label htmlFor="dateOfBirth" className="text-sm font-medium text-gray-700">Date of Birth</Label>
                <Input id="dateOfBirth" type="date" {...register('dateOfBirth')} className="mt-1" />
                {errors.dateOfBirth && <p className="text-xs text-red-600 mt-1">{errors.dateOfBirth.message}</p>}
              </div>
              <div>
                <Label htmlFor="gender" className="text-sm font-medium text-gray-700">Gender</Label>
                <Select value={genderValue} onValueChange={(val) => setValue('gender', val, { shouldDirty: true })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                    <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && <p className="text-xs text-red-600 mt-1">{errors.gender.message}</p>}
              </div>
            </div>
          </div>
          {/* Contact Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
                <Input id="phone" type="tel" {...register('phone')} className="mt-1" />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
                <Input id="email" type="email" {...register('email')} className="mt-1" />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address" className="text-sm font-medium text-gray-700">Street Address</Label>
                <Input id="address" {...register('address')} className="mt-1" />
                {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address.message}</p>}
              </div>
              <div>
                <Label htmlFor="suburb" className="text-sm font-medium text-gray-700">Suburb</Label>
                <Input id="suburb" {...register('suburb')} className="mt-1" />
                {errors.suburb && <p className="text-xs text-red-600 mt-1">{errors.suburb.message}</p>}
              </div>
              <div>
                <Label htmlFor="postcode" className="text-sm font-medium text-gray-700">Postcode</Label>
                <Input id="postcode" {...register('postcode')} className="mt-1" />
                {errors.postcode && <p className="text-xs text-red-600 mt-1">{errors.postcode.message}</p>}
              </div>
              <div>
                <Label htmlFor="state" className="text-sm font-medium text-gray-700">State</Label>
                <Select value={stateValue} onValueChange={(val) => setValue('state', val, { shouldDirty: true })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="QLD">Queensland</SelectItem>
                    <SelectItem value="NSW">New South Wales</SelectItem>
                    <SelectItem value="VIC">Victoria</SelectItem>
                    <SelectItem value="SA">South Australia</SelectItem>
                    <SelectItem value="WA">Western Australia</SelectItem>
                    <SelectItem value="TAS">Tasmania</SelectItem>
                    <SelectItem value="NT">Northern Territory</SelectItem>
                    <SelectItem value="ACT">Australian Capital Territory</SelectItem>
                  </SelectContent>
                </Select>
                {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state.message}</p>}
              </div>
            </div>
          </div>
          {/* Medicare & Insurance Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Medicare & Insurance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="medicareNumber" className="text-sm font-medium text-gray-700">Medicare Number</Label>
                <Input id="medicareNumber" {...register('medicareNumber')} placeholder="2123 45678 9" className="mt-1" />
                {errors.medicareNumber && <p className="text-xs text-red-600 mt-1">{errors.medicareNumber.message}</p>}
              </div>
              <div>
                <Label htmlFor="medicareExpiry" className="text-sm font-medium text-gray-700">Medicare Expiry</Label>
                <Input id="medicareExpiry" {...register('medicareExpiry')} placeholder="YYYY-MM" className="mt-1" />
                {errors.medicareExpiry && <p className="text-xs text-red-600 mt-1">{errors.medicareExpiry.message}</p>}
              </div>
            </div>
          </div>
          {/* Emergency Contact Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Emergency Contact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="emergencyContactName" className="text-sm font-medium text-gray-700">Contact Name</Label>
                <Input id="emergencyContactName" {...register('emergencyContactName')} className="mt-1" />
                {errors.emergencyContactName && <p className="text-xs text-red-600 mt-1">{errors.emergencyContactName.message}</p>}
              </div>
              <div>
                <Label htmlFor="emergencyContactPhone" className="text-sm font-medium text-gray-700">Contact Phone</Label>
                <Input id="emergencyContactPhone" type="tel" {...register('emergencyContactPhone')} className="mt-1" />
                {errors.emergencyContactPhone && <p className="text-xs text-red-600 mt-1">{errors.emergencyContactPhone.message}</p>}
              </div>
              <div>
                <Label htmlFor="emergencyContactRelation" className="text-sm font-medium text-gray-700">Relationship</Label>
                <Input id="emergencyContactRelation" {...register('emergencyContactRelation')} placeholder="e.g., Spouse, Parent, Sibling" className="mt-1" />
                {errors.emergencyContactRelation && <p className="text-xs text-red-600 mt-1">{errors.emergencyContactRelation.message}</p>}
              </div>
            </div>
          </div>
          {/* Medical History Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Medical History</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="allergies" className="text-sm font-medium text-gray-700">Allergies</Label>
                <Textarea
                  id="allergies"
                  {...register('allergies')}
                  placeholder="Enter allergies separated by commas (e.g., Penicillin, Peanuts)"
                  rows={2}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">Separate multiple allergies with commas</p>
              </div>
              <div>
                <Label htmlFor="bloodType" className="text-sm font-medium text-gray-700">Blood Type</Label>
                <Select value={bloodTypeValue || ''} onValueChange={(val) => setValue('bloodType', val, { shouldDirty: true })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select blood type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => window.location.reload()}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit" disabled={!isDirty}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </PortalLayout>
  );
}