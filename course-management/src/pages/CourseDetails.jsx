import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import DashboardLayout from "../components/layout/DashboardLayout";

function getCourseId(course, fallbackId) {
  return course.id || course._id || fallbackId;
}

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const res = await API.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (loadError) {
        setError(
          loadError.response?.data?.message ||
            "Course not found. Please check the ID and try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Delete this course permanently from the system?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.delete(`/courses/${id}`);
      navigate("/dashboard");
    } catch (deleteError) {
      setError(
        deleteError.response?.data?.message ||
          "The course could not be deleted."
      );
    }
  };

  return (
    <DashboardLayout>
      {error ? <p className="status-message error">{error}</p> : null}

      {loading ? (
        <section className="panel empty-state">
          <p>Loading course details...</p>
        </section>
      ) : course ? (
        <section className="panel detail-panel">
          <div className="section-heading">
            <p className="eyebrow">Get Course By ID</p>
            <h2>{course.courseName || course.name || "Untitled course"}</h2>
            <p>
              Review the detailed course information, then update or remove the
              record if needed.
            </p>
          </div>

          <div className="detail-grid">
            <div className="detail-card">
              <span>Course ID</span>
              <strong>{getCourseId(course, id)}</strong>
            </div>

            <div className="detail-card">
              <span>Course Name</span>
              <strong>{course.courseName || course.name || "N/A"}</strong>
            </div>

            <div className="detail-card detail-card--wide">
              <span>Description</span>
              <p>{course.description || "No description available."}</p>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate(`/edit/${getCourseId(course, id)}`)}
            >
              Update Course
            </button>
            <button
              type="button"
              className="danger-button"
              onClick={handleDelete}
            >
              Delete Course
            </button>
          </div>
        </section>
      ) : null}
    </DashboardLayout>
  );
}
