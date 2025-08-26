# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

# Étapes d’installation et configuration de Node.js

Si jamais vous n'avez pas Node assurez vous d'installer la version la plus stable (LTS actuellement 20.18) au lieu de la derniére en date sur le site https://nodejs.org/.
Durant l'installation laissez les réglages par défaut.
Une fois le projet récuperer il faut lancer la commande "npm install" qui installera tout les bibliothéques disponible dans le ficier package.json, assurer vous d'avoir vite et nodemon d'installer sinon taper "npm install -g vite nodemon"

## Étapes de création et test du projet React

Pour que chaque tâche comporte un état de type bollean (fait/pas fait) lors de sa création il faut ajouter cette partie de code qui mettra la tâche automatiquement sur false:

    const addTask = (e) => {
        e.preventDefault()
        setTasks([...tasks, { text: task, done: false }])
        setTask('')
    }

Ensuite afin d'inverser l'état d'une tâche, il suffit de cliquer sur la tache de la liste une fois avoir ajouter ce code :

    const toggleTask = (index) => {
    const newTasks = [...tasks];     // copie du tableau actuel
    newTasks[index].done = !newTasks[index].done;  // inverse done
    setTasks(newTasks);              // met à jour le state
    }

Si l'état de la tache une fois inversé est true, elle sera barré :

    <li style={{ textDecoration: t.done ? "line-through" : "none" }}>
    {t.text}
    </li>

Pour tester le programme il faut taper dans un terminal autre que powershell : npm run dev

### Difficultés rencontrées et solutions adoptées

La premiére difficulté à était de s'appercevoir que le terminal powershelle ne fonctionne pas.
Ensuite pour une meilleur lisibilité il c'est avéré plus simple de séparer le code pour soulager le fichier app.jsx via les imports
