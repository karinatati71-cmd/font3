import Search from "../components/Search.jsx";
import StudentTable from "../components/StudentTable.jsx";
import MainLayout from "../layout/MainLayout.jsx";
import Header from "../components/Header.jsx";
import { getStudents } from "../services/studentService.js";
import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const listStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    listStudents();
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.first_name.toLowerCase().includes(search.toLowerCase()) ||
      student.last_name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.phone_number.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <Header title="Página de Estudiantes" description="Bienvenido al sistema de gestión de estudiantes" />
      <Search
        searchTerm={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar estudiante..."
      />
      <StudentTable students={filteredStudents} />
    </MainLayout>
  );
}

export default Students;