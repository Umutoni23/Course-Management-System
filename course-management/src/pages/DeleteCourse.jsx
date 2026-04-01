import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import DashboardLayout from "../components/layout/DashboardLayout";

export default function DeleteCourse() {
  const [courseId, setCourseId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleDelete = async (event) => {
    event.preventDefault();

    if (!courseId.trim()) {
      setError("Enter a course ID before deleting.");
      setSuccess("");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete course ${courseId.trim()}?`
    );

    if (!confirmed) {
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await API.delete(`/courses/${courseId.trim()}`);
      setSuccess("Course deleted successfully.");
      setCourseId("");
    } catch (deleteError) {
      setError(
        deleteError.response?.data?.message ||
          "Could not delete that course. Please check the ID and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      {success ? <p className="status-message success">{success}</p> : null}
      {error ? <p className="status-message error">{error}</p> : null}

      <section className="panel panel--form">
        <div className="section-heading">
          <p className="eyebrow">Delete Course</p>
          <h2>Remove a course by ID</h2>
          <p>
            Use this page when you want a direct delete option from the sidebar.
          </p>
        </div>

        <form className="course-form" onSubmit={handleDelete}>
          <label className="field">
            <span>Course ID</span>
            <input
              value={courseId}
              onChange={(event) => setCourseId(event.target.value)}
              placeholder="Enter the course ID"
              required
            />
          </label>

          <div className="detail-actions">
            <button
              type="submit"
              className="danger-button"
              disabled={submitting}
            >
              {submitting ? "Deleting..." : "Delete Course"}
            </button>

            <button
              type="button"
              className="ghost-button"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </form>
      </section>
    </DashboardLayout>
  );
}
