import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import StudentLayout from '../layouts/StudentLayout';
import AdminLayout from '../layouts/AdminLayout';
import Home from '../pages/Home';
import Auth from '../pages/Auth';
import StudentDashboard from '../pages/StudentDashboard';
import ExploreClasses from '../pages/ExploreClasses';
import LearningHub from '../pages/LearningHub';
import MyProgress from '../pages/MyProgress';
import QuizZone from '../pages/QuizZone';
import AdminDashboard from '../pages/AdminDashboard';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
      </Route>
      <Route element={<ProtectedRoute role="student"><StudentLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/classes" element={<ExploreClasses />} />
        <Route path="/learning" element={<LearningHub />} />
        <Route path="/progress" element={<MyProgress />} />
        <Route path="/quiz" element={<QuizZone />} />
      </Route>
      <Route element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
