import {useState} from 'react'



export function TaskList() {
    const [task, setTask] = useState('')    // texte de la nouvelle tâche
    const [tasks, setTasks] = useState([])  // tableau de toutes les tâches

    const addTask = (e) => {
        e.preventDefault()  //empêche le rechargement de la page lors de l’envoi du formulaire
        setTasks([...tasks, { text: task, done: false }]) // ajoute la nouvelle tâche à la liste ✅ chaque tâche a "done"
        setTask('')  // vide le champ texte après l’ajout
    }
    
    const toggleTask = (index) => {
        const newTasks = [...tasks]
        newTasks[index].done = !newTasks[index].done // inverse l’état done de la tâche
        setTasks(newTasks)  // met à jour l’affichage
    }



return (
    <section>
        <h2> Ma liste des trucs à faire </h2>
        <form onSubmit={addTask}>
            <input value={task} onChange={(e) => setTask(e.target.value)} />
            <button type="submit" > Ajouter la tache </button>
        </form>
        <h3>Cliquer sur le texte de la tache pour la valider</h3>
        <ul>
            {tasks.map((t, index)=>(
                <li 
                    key={index} 
                    onClick={() => toggleTask(index)} 
                    style={{ textDecoration: t.done ? "line-through" : "none", cursor: "pointer" }} // si done est vrai → texte barré (line-through)
                >
                    {t.text}
                </li>
            ))}
        </ul>
    </section>
)


};









