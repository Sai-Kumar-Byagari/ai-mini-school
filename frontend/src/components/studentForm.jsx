import { useEffect, useState } from "react";
import api from "../api";

const StudentForm = ({ selectedStudent, onSaved }) => {
    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        mobile: "",
        dob: ""
    });

    useEffect(() => {
        if (selectedStudent) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setForm(selectedStudent);
        }
    }, [selectedStudent]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async () => {
        if (form.id) {
        await api.put(`/students/${form.id}`, form);
        } else {
        await api.post("/students", form);
        }

        setForm({
        first_name: "",
        last_name: "",
        email: "",
        mobile: "",
        dob: ""
        });

        onSaved();
    };

    return (
        <div>
        <h2>{form.id ? "Edit Student" : "Add Student"}</h2>

        <input name="first_name" placeholder="First Name" value={form.first_name} onChange={handleChange} />
        <input name="last_name" placeholder="Last Name" value={form.last_name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} />
        <input name="dob" type="date" value={form.dob} onChange={handleChange} />

        <br /><br />
        <button onClick={submit} style={{backgroundColor:'blue'}}>Save</button>
        </div>
    );
}

export default StudentForm;