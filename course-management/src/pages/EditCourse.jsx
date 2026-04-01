import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import CourseForm from "../components/CourseForm";
import DashboardLayout from "../components/layout/DashboardLayout";

const initialForm = {
  courseName: "",
  description: "",
};

export default function EditCourse() {
  const { id } = useParams();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const res = await API.get(`/courses/${id}`);
        setForm({
          courseName: res.data.courseName || res.data.name || "",
          description: res.data.description || "",
        });
      } catch (loadError) {
        setError(
          loadError.response?.data?.message ||
            "Unable to load this course for editing."
        );
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await API.put(`/courses/${id}`, form);
      navigate(`/course/${id}`);
    } catch (updateError) {
      setError(
        updateError.response?.data?.message ||
          "Course update failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      {error ? <p className="status-message error">{error}</p> : null}

      {loading ? (
        <section className="panel empty-state">
          <p>Loading course details...</p>
        </section>
      ) : (
        <CourseForm
          form={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Save Changes"
          title="Update an existing course"
          description="Edit the selected course and save the latest details."
        />
      )}
    </DashboardLayout>
  );
}
