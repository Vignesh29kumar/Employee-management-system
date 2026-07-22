import React, { useState, useEffect } from 'react'
import { employeeAdd, employeeEdit } from '../api/axios'

const initialForm = {
    employeeName: '',
    email: '',
    department: 'Engineering',
    designation: '',
    status: 'Active',
    joiningDate: '',
}

export default function EmployeeForm({ isOpen, onClose, onSubmit, employee, loading, error }) {
    console.log("employee", employee);
    const [formData, setFormData] = useState(initialForm)
    console.log("formData", formData);
    useEffect(() => {
        if (employee) {
            setFormData(employee)
        } else {
            setFormData(initialForm)
        }
    }, [employee, isOpen])

    const handleChange = (e) => {

        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {

        e.preventDefault()
        try {
            let resp;

            if (employee?._id) {
                resp = await employeeEdit(formData);
            } else {
                resp = await employeeAdd(formData);
            }

            if (resp.status) {
                setFormData((prevEmployees) => [...prevEmployees, resp.data]);
                window.location.reload();
            } else {
                console.log(resp.message);
            }
        } catch (error) {
            console.log(error);
        }

    }

    if (!isOpen) return null

    const departments = ['Engineering', 'Design', 'Marketing', 'HR', 'Sales','Developer','Tester','Manager','Team Lead','Intern']
    const statuses = ['Active', 'Deactive', 'Onleave']

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{employee ? 'Edit Employee' : 'Create Employee'}</h3>
                    <button className="ghost-btn" onClick={onClose}>
                        Close
                    </button>
                </div>
                <form className="form-grid modal-form" onSubmit={handleSubmit}>
                    <label>
                        <span>Name *</span>
                        <input name="employeeName" value={formData?.employeeName} onChange={handleChange} required />
                    </label>
                    <label>
                        <span>Email *</span>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </label>
                    <label>
                        <span>Department *</span>
                        <select name="department" value={formData?.department} onChange={handleChange}>
                            {departments?.map((dept) => (
                                <option key={dept} value={dept}>
                                    {dept}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <span>Designation *</span>
                        <input name="designation" value={formData?.designation} onChange={handleChange} required />
                    </label>
                    <label>
                        <span>Status *</span>
                        <select name="status" value={formData.status} onChange={handleChange}>
                            {statuses?.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <span>Joining Date *</span>
                        <input type="date" name="joiningDate" value={formData?.joiningDate ? new Date(formData.joiningDate).toISOString().split('T')[0] : ''} onChange={handleChange} required />
                    </label>
                    {error ? <p className="error-text">{error}</p> : null}
                    <div className="modal-actions">
                        <button type="button" className="secondary-btn" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="primary-btn" disabled={loading}>
                            {loading ? 'Saving...' : employee ? 'Save Changes' : 'Create Employee'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
