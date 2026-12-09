import { useState } from 'react';
import AdminSidebar from '../components/navigation/AdminSidebar';
import Overview from '../components/admin/Overview';
import ManageClasses from '../components/admin/ManageClasses';
import ManageLessons from '../components/admin/ManageLessons';
import ManageStudents from '../components/admin/ManageStudents';
import Reports from '../components/admin/Reports';
import AdminSettings from '../components/admin/AdminSettings';

const SECTIONS = { overview: Overview, classes: ManageClasses, lessons: ManageLessons, students: ManageStudents, reports: Reports, settings: AdminSettings };
export default function AdminDashboard() {
  const [sec, setSec] = useState('overview'); const Section = SECTIONS[sec];
  return <div className="row g-3"><div className="col-lg-2"><AdminSidebar sec={sec} onChange={setSec} /></div><div className="col-lg-10"><Section /></div></div>;
}
