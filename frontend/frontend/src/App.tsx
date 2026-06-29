import { useState } from "react";
import { BrowserProvider, Contract } from "ethers";
import TodoAbi from "./abi/Todo.json";

const TODO_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

interface Task {
  text: string;
  completed: boolean;
}

function App() {
  const [account, setAccount] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskText, setTaskText] = useState<string>("");
  const [error, setError] = useState<string>("");

  // Load all tasks from blockchain
  async function loadTasks(contract: Contract) {
    const count = await contract.getTaskCount();
    const loadedTasks: Task[] = [];

    for (let i = 0; i < Number(count); i++) {
      const task = await contract.getTask(i);
      loadedTasks.push({
        text: task[0],
        completed: task[1],
      });
    }

    setTasks(loadedTasks);
  }

  // Connect wallet
  async function connectWallet() {
    try {
      if (!window.ethereum) {
        alert("MetaMask not installed");
        return;
      }

      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setAccount(accounts[0]);

      const contract = new Contract(
        TODO_ADDRESS,
        TodoAbi.abi,
        provider
      );

      await loadTasks(contract);
    } catch (err) {
      console.error(err);
      setError("Failed to connect wallet or load tasks.");
    }
  }

  // Add task
  async function addTask() {
    if (!taskText) return;

    try {
      if (!window.ethereum) return;

      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new Contract(
        TODO_ADDRESS,
        TodoAbi.abi,
        signer
      );

      const tx = await contract.addTask(taskText);
      await tx.wait();

      await loadTasks(contract);
      setTaskText("");
    } catch (err) {
      console.error(err);
      setError("Failed to add task.");
    }
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>📝 Blockchain Todo</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p><b>Connected:</b> {account}</p>

          <input
            type="text"
            placeholder="New task"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            style={{ marginRight: "0.5rem" }}
          />
          <button onClick={addTask}>Add Task</button>

          <hr />

          <h3>Your Tasks</h3>

          {tasks.length === 0 ? (
            <p>No tasks yet.</p>
          ) : (
            <ul>
              {tasks.map((task, index) => (
                <li key={index}>
                  {task.completed ? "✅" : "⬜"} {task.text}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;
