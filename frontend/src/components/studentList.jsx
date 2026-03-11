import { useEffect, useState } from "react";
import api from "../api";

const StudentList = ({ onEdit }) => {
    const [students, setStudents] = useState([]);

    const fetchStudents = async () => {
        const res = await api.get("/students");
        setStudents(res.data);
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchStudents();
    }, []);

    return (
        <div>
        <h2>Students</h2>
        <table border="1" cellPadding="8">
            <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>DOB</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
            {students.map((s) => (
                <tr key={s.id}>
                <td>{s.first_name} {s.last_name}</td>
                <td>{s.email}</td>
                <td>{s.mobile}</td>
                <td>{s.dob}</td>
                <td>
                    <button onClick={() => onEdit(s)}>Edit</button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    );
}

export default StudentList;