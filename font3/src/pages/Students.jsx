import Header from '../components/Header';
import Search from '../components/Search';
import StudentTable from '../components/StudentTable';
import Footer from '../components/Footer';
import Nav from '../components/Nav';

function Students() {
    const filterStudents = students.filter((student) => {
        const searchTerm = searchQuery.toLowerCase();
        return (
            student.name.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm)
        );
    });

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Nav />
      </header>
      title="Estudiantes"
      description="Gestión de estudiantes registrados en el sistema."
      txtBtn="Agregar Estudiante"

      <main className="flex-1 p-4 space-y-4">
        <Search />
        <StudentTable />
      </main>

      <footer className="mt-4">
        <Footer />
      </footer>
    </div>
  );
}

export default Students;