import type { Metadata } from 'next';
import { NextgenLmsCaseStudy } from '@/components/nextgen-lms-case-study';

export const metadata: Metadata = {
  title: 'NextGen School – LMS Case Study — Tanvi Bhadane',
  description:
    'Case study for NextGen School – Learning Management System (LMS): UI design, multi-role user flows, and frontend development across Student, Teacher, Institution, and Admin portals.',
};

export default function NextgenSchoolLmsPage() {
  return <NextgenLmsCaseStudy />;
}
