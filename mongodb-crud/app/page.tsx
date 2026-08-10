"use client";

import { useEffect, useState } from "react";

export default function StudentPage() {
  const [students, setStudents] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");

  const [editingId, setEditingId] = useState("");

  // ==========================
  // Read Students
  // ==========================
  const fetchStudents = async () => {

  const response = await fetch("/api/students");

  const data = await response.json();

  console.log(data);

  setStudents(data);

};

  useEffect(() => {
    fetchStudents();
  }, []);

  // ==========================
  // Add Student
  // ==========================
  const handleSubmit = async () => {
    await fetch("/api/students", {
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

    setName("");
    setAge("");
    setCity("");

    fetchStudents();
  };

  // ==========================
  // Edit Student
  // ==========================
  const handleEdit = (student: any) => {
    setEditingId(student._id);

    setName(student.name);
    setAge(student.age);
    setCity(student.city);
  };

  // ==========================
  // Update Student
  // ==========================
  const handleUpdate = async () => {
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
  };

  // ==========================
  // Delete Student
  // ==========================
  const handleDelete = async (id: string) => {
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
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Management System</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <br />
      <br />

      {editingId ? (
        <button onClick={handleUpdate}>
          Update Student
        </button>
      ) : (
        <button onClick={handleSubmit}>
          Add Student
        </button>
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
          {students.map((student: any) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.city}</td>

              <td>
                <button onClick={() => handleEdit(student)}>
                  Edit
                </button>

                {"  "}

                <button
                  onClick={() => handleDelete(student._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}