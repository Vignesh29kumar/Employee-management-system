import React from 'react'
import { employeeLists } from '../api/axios';
import { useState } from 'react';
import { useEffect } from 'react';

export default function EmployeeTable({ employees, onEdit, onDelete }) {

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Status</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees?.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.employeeName}</td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.designation}</td>
              <td>
                <span className="status-badge" data-status={employee?.status?.toLowerCase().replace(' ', '-')}>
                  {employee.status}
                </span>
              </td>
              <td>{employee?.joiningDate ? new Date(employee.joiningDate).toLocaleDateString() : 'N/A'}</td>
              <td>
                <div className="inline-actions">
                  <button className="ghost-btn" onClick={() => onEdit(employee)}>
                    Edit
                  </button>
                  <button className="danger-btn" onClick={() => onDelete(employee?._id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
