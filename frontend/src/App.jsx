import { useState } from "react";
import StudentList from "./components/studentList";
import StudentForm from "./components/studentForm";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [refresh, setRefresh] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <StudentForm
        selectedStudent={selectedStudent}
        onSaved={() => {
          setSelectedStudent(null);
          setRefresh(!refresh);
        }}
      />

      <hr />

      <StudentList
        key={refresh}
        onEdit={(student) => setSelectedStudent(student)}
      />
    </div>
  );
}

export default App;