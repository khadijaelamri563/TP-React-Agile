function TaskItem({ task, onComplete, onDelete }) {
  return (
    <div className="task-item">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        État :{" "}
        <strong>
          {task.completed ? "Terminée" : "En cours"}
        </strong>
      </p>

      {!task.completed && (
        <button onClick={() => onComplete(task.id)}>
          Terminer
        </button>
      )}

      <button onClick={() => onDelete(task.id)}>
        Supprimer
      </button>
    </div>
  );
}

export default TaskItem;