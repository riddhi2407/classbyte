import { Outlet } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
export default function AdminLayout() {
  return <div className="bg-body-tertiary min-vh-100"><Navbar /><div className="container-xl py-4"><Outlet /></div></div>;
}
