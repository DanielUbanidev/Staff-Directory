import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useConfirmation } from '../../../components/ui/ConfirmationDialog';
import { useNotification } from '../../../components/ui/NotificationToast';
import { getGradeLevelBadge } from '../../../utils/gradeLevelColors.jsx';

const EmployeeTable = ({ 
  employees, 
  onEdit, 
  onView, 
  onDelete, 
  sortConfig,
  onSort,
}) => {
  const { confirm } = useConfirmation();
  const { success, error } = useNotification();
  const [deletingId, setDeletingId] = useState(null);

  // Keep a local copy so UI updates immediately (optimistic) and rolls back on error.
  const [localEmployees, setLocalEmployees] = useState(Array.isArray(employees) ? employees : []);
  useEffect(() => {
    setLocalEmployees(Array.isArray(employees) ? employees : []);
  }, [employees]);

  const handleDelete = async (employee) => {
    const confirmed = await confirm({
      title: 'Delete Employee',
      message: `Are you sure you want to delete ${employee?.name}? This action cannot be undone.`,
      type: 'destructive',
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });

    if (!confirmed) return;

    // if (typeof onDelete !== 'function') {
    //   console.error('onDelete handler is not provided');
    //   error('Delete handler not available');
    //   return;
    // }

    const prev = localEmployees;
    const idStr = String(employee?.id);

    try {
      setDeletingId(idStr);
      // optimistic UI remove
      setLocalEmployees(prev.filter(e => String(e?.id) !== idStr));

      // await parent to perform actual delete (API) and update parent state
      await onDelete(employee?.id);

      success(`${employee?.name} has been deleted successfully`);
    } catch (err) {
      console.error('Failed to delete employee', err);
      error('Failed to delete employee. Please try again.');
      // rollback
      setLocalEmployees(prev);
    } finally {
      setDeletingId(null);
    }
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                <button
                  onClick={() => onSort('name')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors"
                >
                  <span>Name</span>
                  {getSortIcon('name')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                <button
                  onClick={() => onSort('department')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors"
                >
                  <span>Department</span>
                  {getSortIcon('department')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                <button
                  onClick={() => onSort('role')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors"
                >
                  <span>Role</span>
                  {getSortIcon('role')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                <button
                  onClick={() => onSort('gradeLevel')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors"
                >
                  <span>Grade Level</span>
                  {getSortIcon('gradeLevel')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Country</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">State</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Address</th>
              <th className="w-32 px-4 py-3 text-right text-sm font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {localEmployees?.map((employee) => (
              <tr key={employee?.id ?? Math.random()} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {employee?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{employee?.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-foreground">{employee?.department}</td>
                <td className="px-4 py-4 text-sm text-foreground">{employee?.role}</td>
                <td className="px-4 py-4">
                  {getGradeLevelBadge(employee?.gradeLevel)}
                </td>
                <td className="px-4 py-4 text-sm text-foreground">{employee?.country}</td>
                <td className="px-4 py-4 text-sm text-foreground">{employee?.state}</td>
                <td className="px-4 py-4 text-sm text-foreground max-w-xs truncate" title={employee?.address}>
                  {employee?.address}
                </td>
                <td className="px-4 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onView(employee)}
                      iconName="Eye"
                      className="text-muted-foreground hover:bg-yellow-500 hover:text-white transition-colors"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(employee)}
                      iconName="Edit"
                      className="text-muted-foreground hover:bg-green-500 hover:text-white transition-colors"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(employee)}
                      disabled={deletingId !== null && String(deletingId) === String(employee?.id)}
                      iconName="Trash2"
                      className="text-muted-foreground hover:bg-red-500 hover:text-white transition-colors"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Empty State */}
        {localEmployees?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              No employees found
            </h3>
            <p className="text-muted-foreground mb-4">
              Get started by adding your first employee
            </p>
            <Button onClick={() => onEdit(null)} iconName="Plus">
              Add Employee
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeTable;
