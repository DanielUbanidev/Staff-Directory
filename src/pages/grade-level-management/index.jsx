import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { NotificationProvider } from '../../components/ui/NotificationToast';
import { ConfirmationProvider } from '../../components/ui/ConfirmationDialog';
import LoadingOverlay from '../../components/ui/LoadingOverlay';
import GradeLevelList from './components/GradeLevelList';
import GradeLevelForm from './components/GradeLevelForm';
import BulkOperationsPanel from './components/BulkOperationsPanel';
import GradeLevelStats from './components/GradeLevelStats';
import MobileTabNavigation from './components/MobileTabNavigation';
import { useEmployeeContext } from '../../context/EmployeeContext';

const GradeLevelManagement = () => {
  const navigate = useNavigate();
  const { 
    employees, 
    gradeLevels, 
    updateGradeLevels, 
    bulkAssignGradeLevel 
  } = useEmployeeContext();
  
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('manage');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showBulkOperations, setShowBulkOperations] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleMobileSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSaveGradeLevel = async (levelData) => {
    if (isEditing && selectedLevel) {
      const updatedLevels = gradeLevels.map(level => 
        level.id === selectedLevel.id ? levelData : level
      );
      updateGradeLevels(updatedLevels);
      setSelectedLevel(levelData);
    } else {
      const newLevel = {
        ...levelData,
        id: Date.now().toString(),
        employeeCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const updatedLevels = [...gradeLevels, newLevel];
      updateGradeLevels(updatedLevels);
    }
    
    // Reset form state
    if (!isEditing) {
      setSelectedLevel(null);
    }
  };

  const handleEditLevel = (level) => {
    setSelectedLevel(level);
    setIsEditing(true);
    setActiveTab('create');
  };

  const handleDeleteLevel = (levelId) => {
    const updatedLevels = gradeLevels.filter(level => level.id !== levelId);
    updateGradeLevels(updatedLevels);
    
    if (selectedLevel?.id === levelId) {
      setSelectedLevel(null);
      setIsEditing(false);
    }
  };

  const handleReorderLevels = (draggedId, targetId) => {
    const draggedIndex = gradeLevels.findIndex(level => level.id === draggedId);
    const targetIndex = gradeLevels.findIndex(level => level.id === targetId);
    
    if (draggedIndex === -1 || targetIndex === -1) return;
    
    const newLevels = [...gradeLevels];
    const [draggedLevel] = newLevels.splice(draggedIndex, 1);
    newLevels.splice(targetIndex, 0, draggedLevel);
    
    updateGradeLevels(newLevels);
  };

  const handleBulkAssign = async (employeeIds, gradeLevel) => {
    // Use the context function for bulk assignment
    bulkAssignGradeLevel(employeeIds, gradeLevel);
  };

  const handleCreateNew = () => {
    setSelectedLevel(null);
    setIsEditing(false);
    setActiveTab('create');
  };

  const handleCancelEdit = () => {
    setSelectedLevel(null);
    setIsEditing(false);
    setActiveTab('manage');
  };

  const filteredGradeLevels = gradeLevels.filter(level =>
    level.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    level.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return <LoadingOverlay isLoading={true} message="Loading grade level management..." />;
  }

  return (
    <NotificationProvider>
      <ConfirmationProvider>
        <div className="min-h-screen bg-background">
          <Header 
            onSidebarToggle={handleMobileSidebarToggle}
            isSidebarCollapsed={isSidebarCollapsed}
          />
          
          <Sidebar 
            isCollapsed={isSidebarCollapsed}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <main className={`
            pt-16 transition-all duration-200 ease-out min-h-screen
            ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'}
          `}>
            <div className="p-6">
              <div className="max-w-7xl mx-auto">
                <Breadcrumbs />
                
                {/* Page Header */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div className="mb-4 lg:mb-0">
                    <h1 className="text-2xl font-semibold text-foreground mb-2">
                      Grade Level Management
                    </h1>
                    <p className="text-muted-foreground">
                      Create and manage employee grade levels with permissions and salary ranges
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={() => setShowBulkOperations(true)}
                      iconName="Users"
                      iconPosition="left"
                      className="hidden lg:flex"
                    >
                      Bulk Operations
                    </Button>
                    
                    <Button
                      onClick={handleCreateNew}
                      iconName="Plus"
                      iconPosition="left"
                      className="hidden lg:flex"
                    >
                      Create Grade Level
                    </Button>
                  </div>
                </div>

                {/* Stats */}
                <GradeLevelStats gradeLevels={gradeLevels} employees={employees} />

                {/* Mobile Tab Navigation */}
                <MobileTabNavigation 
                  activeTab={activeTab} 
                  onTabChange={setActiveTab} 
                  onCreateNew={handleCreateNew}
                />

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Grade Level List */}
                  <div className="lg:col-span-2">
                    <div className="bg-card rounded-lg shadow-elevation-1 p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-foreground">
                          Grade Levels
                        </h2>
                        <Input
                          placeholder="Search grade levels..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          iconName="Search"
                          className="w-64"
                        />
                      </div>
                      
                      <GradeLevelList
                        gradeLevels={filteredGradeLevels}
                        onEdit={handleEditLevel}
                        onDelete={handleDeleteLevel}
                        onReorder={handleReorderLevels}
                      />
                    </div>
                  </div>

                  {/* Grade Level Form */}
                  <div className="lg:col-span-1">
                    <div className="bg-card rounded-lg shadow-elevation-1 p-6">
                      <GradeLevelForm
                        gradeLevel={selectedLevel}
                        isEditing={isEditing}
                        onSave={handleSaveGradeLevel}
                        onCancel={handleCancelEdit}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* Bulk Operations Panel */}
          <BulkOperationsPanel
            employees={employees}
            gradeLevels={gradeLevels}
            onBulkAssign={handleBulkAssign}
            isVisible={showBulkOperations}
            onClose={() => setShowBulkOperations(false)}
          />
        </div>
      </ConfirmationProvider>
    </NotificationProvider>
  );
};

export default GradeLevelManagement;