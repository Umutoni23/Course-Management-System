function getCourseTitle(course) {
  return course.courseName || course.name || "Untitled course";
}

function getCourseId(course) {
  return course.id || course._id || "N/A";
}

export default function CourseCard({ course, onView, onEdit, onDelete }) {
  return (
    <article className="course-card">
      <div className="course-card__header">
        <p className="eyebrow">Course Record</p>
        <h3>{getCourseTitle(course)}</h3>
      </div>

      <p className="course-card__meta">Course ID: {getCourseId(course)}</p>
      <p className="course-card__description">
        {course.description || "No description has been added yet."}
      </p>

      <div className="course-card__actions">
        <button type="button" className="ghost-button" onClick={onView}>
          View
        </button>
        <button type="button" className="ghost-button" onClick={onEdit}>
          Edit
        </button>
        <button type="button" className="danger-button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}
