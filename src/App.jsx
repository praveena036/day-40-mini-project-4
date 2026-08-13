import { useState } from "react";
import "./App.css";

function App() {
  const [course, setCourse] = useState({
    studentName: "",
    courseName: "",
    duration: "",
  });

  const [error, setError] = useState("");
  const [enrolled, setEnrolled] = useState(false);

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });

    setError("");
    setEnrolled(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !course.studentName ||
      !course.courseName ||
      !course.duration
    ) {
      setError("⚠️ Please fill in all fields");
      return;
    }

    setError("");
    setEnrolled(true);
  };

  return (
    <div className="app">

      <header>
        <div className="logo">🎓 LearnSpace</div>
        <span>Course Enrollment</span>
      </header>

      <main>

        <div className="heading">
          <p>START YOUR LEARNING JOURNEY</p>

          <h1>
            Course <span>Enrollment</span>
          </h1>

          <p>
            Choose your course and begin learning today.
          </p>
        </div>

        <div className="container">

          {/* FORM */}

          <div className="form-card">

            <h2>📝 Enrollment Form</h2>

            <form onSubmit={handleSubmit}>

              <label>👤 Student Name</label>

              <input
                type="text"
                name="studentName"
                placeholder="Enter student name"
                value={course.studentName}
                onChange={handleChange}
              />

              <label>📚 Select Course</label>

              <select
                name="courseName"
                value={course.courseName}
                onChange={handleChange}
              >
                <option value="">
                  Choose a course
                </option>

                <option value="React JS">
                  React JS
                </option>

                <option value="JavaScript">
                  JavaScript
                </option>

                <option value="Python">
                  Python
                </option>

                <option value="Web Development">
                  Web Development
                </option>

                <option value="UI/UX Design">
                  UI/UX Design
                </option>
              </select>

              <label>⏱️ Course Duration</label>

              <select
                name="duration"
                value={course.duration}
                onChange={handleChange}
              >
                <option value="">
                  Select duration
                </option>

                <option value="1 Month">
                  1 Month
                </option>

                <option value="3 Months">
                  3 Months
                </option>

                <option value="6 Months">
                  6 Months
                </option>

                <option value="1 Year">
                  1 Year
                </option>
              </select>

              {error && (
                <div className="error">
                  {error}
                </div>
              )}

              <button type="submit">
                🚀 Enroll Now
              </button>

            </form>
          </div>

          {/* COURSE PREVIEW */}

          <div className="preview-card">

            <h2>🎓 Enrollment Preview</h2>

            {enrolled ? (
              <div className="profile">

                <div className="course-icon">
                  🎓
                </div>

                <h2>{course.studentName}</h2>

                <p className="welcome">
                  Welcome to LearnSpace!
                </p>

                <div className="details">

                  <div>
                    <span>📚</span>

                    <section>
                      <small>Course</small>

                      <strong>
                        {course.courseName}
                      </strong>
                    </section>
                  </div>

                  <div>
                    <span>⏱️</span>

                    <section>
                      <small>Duration</small>

                      <strong>
                        {course.duration}
                      </strong>
                    </section>
                  </div>

                </div>

                <div className="success">
                  🎉 Enrollment Successful!
                </div>

              </div>
            ) : (
              <div className="empty">

                <div>📚</div>

                <h3>No Enrollment Yet</h3>

                <p>
                  Fill the form to enroll in a course.
                </p>

              </div>
            )}

          </div>

        </div>

      </main>

      <footer>
        🎓 LearnSpace • Learn. Grow. Succeed.
      </footer>

    </div>
  );
}

export default App;