
import { Button, TextField } from "@mui/material";
import "../style/AddStudent.css";
import { useState } from "react";

const AddStudent = () => {

    const [student_id, setStudent_id] = useState("");
    const [student_name, setStudent_name] = useState("");
    const [student_age, setStudent_age] = useState("");

    const addStudentInfo = async () => {

        const student = {
            studentId: Number(student_id),
            studentName: student_name,
            studentAge: Number(student_age)
        };

        const response = await fetch("http://localhost:8080/student/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const data = await response.json();
        console.log(data);

        alert("Student Added Successfully!");

        setStudent_id("");
        setStudent_name("");
        setStudent_age("");
    };

    return (
        <div className="container">
            <div className="sub-container">

                <h1>Add Student</h1>

                <TextField
                    value={student_id}
                    label="Student ID"
                    onChange={(e) => setStudent_id(e.target.value)}
                />

                <TextField
                    value={student_name}
                    label="Student Name"
                    onChange={(e) => setStudent_name(e.target.value)}
                />

                <TextField
                    value={student_age}
                    label="Student Age"
                    onChange={(e) => setStudent_age(e.target.value)}
                />

                <Button
                    variant="contained"
                    onClick={addStudentInfo}
                >
                    Add Student
                </Button>

            </div>
        </div>
    );
};

export default AddStudent;
