import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { NotificationProvider } from "components/ui/NotificationToast";
import { ConfirmationProvider } from "components/ui/ConfirmationDialog";
import NotFound from "pages/NotFound";

import AddEditEmployeeForm from './pages/add-edit-employee-form';
import EmployeeDirectoryDashboardWithProviders from './pages/employee-directory-dashboard';
import EmployeeProfileDetailView from './pages/employee-profile-detail-view';
import GradeLevelManagement from './pages/grade-level-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <NotificationProvider>
          <ConfirmationProvider>
            <ScrollToTop />
            <RouterRoutes>
              {/* Define your route here */}
              <Route path="/" element={<EmployeeDirectoryDashboardWithProviders />} />
      
              <Route path="/add-edit-employee-form" element={<AddEditEmployeeForm />} />
              <Route path="/employee-directory-dashboard" element={<EmployeeDirectoryDashboardWithProviders />} />
              <Route path="/employee-profile-detail-view" element={<EmployeeProfileDetailView />} />
              <Route path="/grade-level-management" element={<GradeLevelManagement />} />
              <Route path="*" element={<NotFound />} />
            </RouterRoutes>
          </ConfirmationProvider>
        </NotificationProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;