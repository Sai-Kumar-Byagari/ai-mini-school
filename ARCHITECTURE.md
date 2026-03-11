Frontend:
	React + Vite

Backend:
	Node.js + Express

Database:
	MySQL

Screens:
    -Separate login screens for Admin,Staff,Parent and student
    -Dashboard screens

Modules:
	-User Login
	-Dashboard

API Endpoints:

GET /students
Returns list of students

POST /students
Creates a student

PUT /students/:id
Updates a student

Database Table:
students 
- id (primary key) int(11) 	AUTO_INCREMENT
- first_name varchar(100)	
- last_name varchar(150)	
- email varchar(100)	
- mobile varchar(15)	
- dob date
- created_at datetime
- updated_at datetime