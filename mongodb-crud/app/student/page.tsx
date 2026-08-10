"use client";

import { useEffect, useState } from "react";

export default function StudentPage() {
  const [students, setStudents] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");

  const [editingId, setEditingId] = useState("");

  // ===========================
  // Read Students
  // ===========================
  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ===========================
  // Add Student
  // ===========================
  const handleSubmit = async () => {
    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          age,
          city,
        }),
      });

      const data = await response.json();

      alert(data.message);

      setName("");
      setAge("");
      setCity("");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // ===========================
  // Edit Student
  // ===========================
  const handleEdit = (student: any) => {
    setEditingId(student._id);

    setName(student.name);
    setAge(student.age);
    setCity(student.city);
  };

  // ===========================
  // Update Student
  // ===========================
  const handleUpdate = async () => {
    try {
      await fetch("/api/students", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editingId,
          name,
          age,
          city,
        }),
      });

      setEditingId("");

      setName("");
      setAge("");
      setCity("");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // ===========================
  // Delete Student
  // ===========================
  const handleDelete = async (id: string) => {
    try {
      await fetch("/api/students", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
        }),
      });

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Management System</h1>

      <div>
        <label>Name</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Age</label>
        <br />
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>City</label>
        <br />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <br />

      {editingId ? (
        <button onClick={handleUpdate}>Update Student</button>
      ) : (
        <button onClick={handleSubmit}>Add Student</button>
      )}

      <hr />

      <h2>All Students</h2>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student: any) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.city}</td>
                <td>
                  <button onClick={() => handleEdit(student)}>
                    Edit
                  </button>

                  {" "}

                  <button
                    onClick={() => handleDelete(student._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4}>No Students Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}