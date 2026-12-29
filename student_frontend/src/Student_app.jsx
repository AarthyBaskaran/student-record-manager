import { useEffect, useState } from "react";
import api from "./api"; // the address of Django API
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";


const paginationModel = { page: 0, pageSize: 5 };
const emptyForm ={
    name:"",
    roll_no:"",
    email:"",
    year: "",
    department:"",
    marks:"",
};

function Stu_app() {
    const [students, setStudents] = useState([]); // 1. All students from the database
    const [form, setForm] = useState(emptyForm); // 2. What the user types in the form
    const [editId , setEditId] = useState(null); // 3. Which student is being edited (null = adding a new student)
    const [errorMessage, setErrorMessage] = useState("");

    const getStudents = async () =>{
        const response = await api.get("students/");
        console.log(response.data);
        setStudents(response.data); 
    }; // READ: get all students from Django
       //We can only use await inside a function marked async
      //wait here until the answer comes back, then continue.

    useEffect(() => {
      // Load students when the page first opens.
      const loadStudents = async () => {
        try {
          const response = await api.get("students/");
          setStudents(response.data);
        } catch (error) {
          console.error("Could not load students:", error);
        }
      };

      loadStudents();
    }, []);

    const handleChange = (e) => {
        setForm({...form,[e.target.name]: e.target.value})
    };// runs every time the user types in any input box

    const handleSubmit = async (e) => {
        e.preventDefault(); // stops from reloding
      setErrorMessage("");

      try {
        if (editId === null){
          await api.post("students/", form); // add new student
        } 
        else{
          await api.put("students/"+ editId+"/", form);
        }

        setForm(emptyForm);
        setEditId(null);
        await getStudents();
      } catch (error) {
        setErrorMessage(
          error.response?.data?.error || error.response?.data?.message || error.message || "Could not save student."
        );
        }
    };

    const handleEdit = (student) => {
        setForm(student);
        setEditId(student.id);
    };

    const handleCancel = () => {
      setForm(emptyForm);
      setEditId(null);
    };
    
    const handleDelete = async(id) => {
        await api.delete("students/"+id+"/");
        getStudents();
    };

    const columns =[
        {field: "name", headerName:"Name", width:150},
        { field: "roll_no", headerName: "Roll No", width: 110 },
        { field: "email", headerName: "Email", width: 220 },
        { field: "year", headerName: "Year", width: 90 },
        { field: "department", headerName: "Department", width: 150 },
        { field: "marks", headerName: "Marks", width: 90 },

        {
            field:"actions",
            headerName:"Actions",
            width:200,
            sortable:false,

            // renderCell lets us put our own buttons inside the cel
            renderCell: (params) => (
        <>
          <Button size="small" onClick={() => handleEdit(params.row)}>
            Edit
          </Button>
          <Button
            size="small"
            color="error"
            onClick={() => handleDelete(params.row.id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return(  
    // page background
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      {/* TOP BAR */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Student Record Manager</Typography>
        </Toolbar>
      </AppBar>

      {/* centered content area */}
      <Container maxWidth="lg" sx={{ mt: 4, pb: 4 }}>
        {/* FORM CARD */}
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            {editId === null ? "Add Student" : "Edit Student"}
          </Typography>

          {errorMessage && (
            <Typography color="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Typography>
          )}

          <form onSubmit={handleSubmit}>
            {/* 3 boxes per row */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 2,
              }}
            >
              <TextField label="Name" name="name" value={form.name} onChange={handleChange} size="small" />
              <TextField label="Roll No" name="roll_no" value={form.roll_no} onChange={handleChange} size="small" />
              <TextField label="Email" name="email" value={form.email} onChange={handleChange} size="small" />
              <TextField label="Year" name="year" value={form.year} onChange={handleChange} size="small" />
              <TextField label="Department" name="department" value={form.department} onChange={handleChange} size="small" />
              <TextField label="Marks" name="marks" value={form.marks} onChange={handleChange} size="small" />
            </Box>

            <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
              <Button type="submit" variant="contained">
                {editId === null ? "Add" : "Update"}
              </Button>
              {editId !== null && (
                <Button variant="outlined" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </Box>
          </form>
        </Paper>

        {/* TABLE CARD */}
        <Paper elevation={3} sx={{ height: 400, width: "100%" }}>
          <DataGrid
            rows={students}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10]}
            sx={{ border: 0 }}
          />
        </Paper>
      </Container>
    </Box>
  );
}

   
export default Stu_app;