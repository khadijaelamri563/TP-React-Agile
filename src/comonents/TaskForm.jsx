
import React, { useState } from "react";
import "./TaskForm.css";
function TaskForm() {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (titre.trim() === "" || description.trim() === "") {
      alert("Veuillez remplir tous les champs");
      return;
    }

    console.log("Titre :", titre);
    console.log("Description :", description);

    setTitre("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ajouter une tâche</h2>

      <div>
        <label htmlFor="titre">Titre de la tâche</label>
        <input
          type="text"
          id="titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          placeholder="Entrez le titre"
        />
      </div>

      <div>
        <label htmlFor="description">Description de la tâche</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Entrez la description"
        />
      </div>

      <button type="submit">Ajouter la tâche</button>
    </form>
  );
}

export default TaskForm;
