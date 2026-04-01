import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import CourseForm from "../components/CourseForm";
import DashboardLayout from "../components/layout/DashboardLayout";

const initialForm = {
  courseName: "",
  description: "",
};

export default function CreateCourse() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await API.post("/courses", form);
      navigate("/dashboard");
    } catch (createError) {
      setError(
        createError.response?.data?.message ||
          "Course creation failed. Please verify the form values."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      {error ? <p className="status-message error">{error}</p> : null}

      <CourseForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Save New Course"
        title="Create a new course"
        description="Add a new course record for supervisors and students."
      />
    </DashboardLayout>
  );
}
