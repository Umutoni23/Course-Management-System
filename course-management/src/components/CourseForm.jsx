function CourseForm({
  form,
  onChange,
  onSubmit,
  submitting,
  submitLabel,
  title,
  description,
}) {
  return (
    <section className="panel panel--form">
      <div className="section-heading">
        <p className="eyebrow">Course Form</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <form className="course-form" onSubmit={onSubmit}>
        <label className="field">
          <span>Course name</span>
          <input
            name="courseName"
            value={form.courseName}
            onChange={onChange}
            placeholder="Introduction to Web Development"
            required
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Write a short description for the course."
            rows="6"
            required
          />
        </label>

        <button type="submit" className="primary-button" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </button>
      </form>
    </section>
  );
}

export default CourseForm;
