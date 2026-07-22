
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";
import SearchFilter from "../components/SearchFilter";
import EmployeeTable from "../components/EmployeeTable";
import Pagination from "../components/Pagination";
import EmployeeForm from "../components/EmployeeForm";
import { employeeDelete, employeeLists } from "../api/axios";

export default function Dashboard() {
    const [employees, setEmployees] = useState([]);

    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("");
    const [status, setStatus] = useState("");

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    // const limit = 5;

    const [totalPages, setTotalPages] = useState(1);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const getEmployees = async () => {
        try {
            setLoading(true);

            const resp = await employeeLists({
                page: Number(page),
                limit: Number(limit),
                search,
                department,
                status,
            });
            console.log("employeeLists_response", resp);
            if (resp.data.status) {
                setEmployees(resp.data.data);
                setTotalPages(Math.ceil(resp.data.counts / limit));
            } else {
                setEmployees([]);
            }
        } catch (error) {
            console.log(error);
            setError("Failed to load employees");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getEmployees();
    }, [page, search, department, status]);

    const analytics = {
        totalEmployees: employees.length,
        activeEmployees: employees.filter((e) => e.status == "Active").length,
        departmentCounts: employees.reduce((acc, emp) => {
            acc[emp.department] = (acc[emp.department] || 0) + 1;
            return acc;
        }, {}),
        statusDistribution: {
            Deactive: employees.filter((e) => e.status == "Deactive").length,
            Onleave: employees.filter((e) => e.status == "Onleave").length,
        },
    };
    console.log("analytiswsswcs", analytics);
    const handleAddEmployee = () => {
        setEditingEmployee(null);
        setIsFormOpen(true);
    };

    const handleEditEmployee = (employee) => {
        setEditingEmployee(employee);
        setIsFormOpen(true);
    };

    const handleDeleteEmployee = async (id) => {
        console.log("delete_employee_id", id);

        const confirmDel = window.confirm("Are you sure you want to delete this employee?");
        if (!confirmDel) {
            return;
        }
        const resp = await employeeDelete({ _id: id });
        if (resp.data.status) {
            // window.location.reload();
            // setEmployees((prev) => prev.filter((emp) => emp._id !== id));
            await getEmployees();
        }
    };

    const handleSubmitForm = async (data) => {
        try {
            if (editingEmployee) {
                // await updateEmployee(editingEmployee._id, data);
            } else {
                // await addEmployee(data);
            }

            setIsFormOpen(false);
            getEmployees();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="page-shell dashboard-shell">
            <Navbar />

            <section className="hero-card">
                <div>
                    <p className="eyebrow">Overview</p>
                    <h2>Employee Management Dashboard</h2>
                </div>

                <button className="primary-btn" onClick={handleAddEmployee}>
                    + Add Employee
                </button>
            </section>

            <DashboardCards analytics={analytics} />

            <Charts analytics={analytics} />

            <section className="card table-card">
                <SearchFilter
                    search={search}
                    onSearchChange={setSearch}
                    department={department}
                    onDepartmentChange={setDepartment}
                    status={status}
                    onStatusChange={setStatus}
                />

                {loading && <p>Loading...</p>}

                {error && <p>{error}</p>}

                {!loading && (
                    <>
                        <EmployeeTable
                            employees={employees}
                            onEdit={handleEditEmployee}
                            onDelete={handleDeleteEmployee}
                        />

                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPreviousPage={() =>
                                setPage((prev) => Math.max(prev - 1, 1))
                            }
                            onNextPage={() =>
                                setPage((prev) => Math.min(prev + 1, totalPages))
                            }
                        />
                    </>
                )}
            </section>

            <EmployeeForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleSubmitForm}
                employee={editingEmployee}
            />
        </div>
    );
}