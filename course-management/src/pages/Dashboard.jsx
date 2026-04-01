import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import DashboardLayout from "../components/layout/DashboardLayout";
import CourseCard from "../components/CourseCard";

function getCourseId(course) {
  return course.id || course._id;
}

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [lookupId, setLookupId] = useState("");
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      setError("");
      const res = await API.get("/courses");
      const records = Array.isArray(res.data) ? res.data : [];
      setCourses(records);
    } catch (fetchError) {
      setError(
        fetchError.response?.data?.message ||
          "Failed to fetch courses. Please log in again and retry."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course? This action cannot be undone."
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.delete(`/courses/${id}`);
      setFeedback("Course deleted successfully.");
      setCourses((currentCourses) =>
        currentCourses.filter((course) => getCourseId(course) !== id)
      );
    } catch (deleteError) {
      setError(
        deleteError.response?.data?.message ||
          "Could not delete the course right now."
      );
    }
  };

  const handleLookup = (event) => {
    event.preventDefault();

    if (!lookupId.trim()) {
      setError("Enter a course ID to open the course details page.");
      return;
    }

    setError("");
    navigate(`/course/${lookupId.trim()}`);
  };

  return (
    <DashboardLayout>
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Course Dashboard</p>
          <h2>All supervisor CRUD actions are available here</h2>
          <p>
            Create a course, get all courses, open a course by ID, edit an
            existing record, or delete a course with confirmation.
          </p>
        </div>

        <div className="hero-panel__actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate("/create")}
          >
            Create Course
          </button>
        </div>
      </section>

      <section className="panel utility-grid">
        <form className="inline-form" onSubmit={handleLookup}>
          <label className="field">
            <span>Get course by ID</span>
            <input
              value={lookupId}
              onChange={(event) => setLookupId(event.target.value)}
              placeholder="Enter course ID"
            />
          </label>

          <button type="submit" className="secondary-button">
            Open Details
          </button>
        </form>

        <div className="stats-card">
          <span>Total Courses</span>
          <strong>{courses.length}</strong>
        </div>
      </section>

      {feedback ? <p className="status-message success">{feedback}</p> : null}
      {error ? <p className="status-message error">{error}</p> : null}

      <section className="section-heading">
        <p className="eyebrow">Get All Courses</p>
        <h2>Available course records</h2>
      </section>

      {loading ? (
        <section className="panel empty-state">
          <p>Loading courses...</p>
        </section>
      ) : courses.length === 0 ? (
        <section className="panel empty-state">
          <h3>No courses found</h3>
          <p>Create your first course to populate the dashboard.</p>
        </section>
      ) : (
        <section className="course-grid">
          {courses.map((course) => {
            const courseId = getCourseId(course);

            return (
              <CourseCard
                key={courseId}
                course={course}
                onView={() => navigate(`/course/${courseId}`)}
                onEdit={() => navigate(`/edit/${courseId}`)}
                onDelete={() => handleDelete(courseId)}
              />
            );
          })}
        </section>
      )}
    </DashboardLayout>
  );
}
