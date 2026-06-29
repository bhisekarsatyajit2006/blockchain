import { ethers } from "ethers";
import fs from "fs";
import path from "path";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

  // Account #0
  const walletA = new ethers.Wallet(
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    provider
  );

  // Account #1
  const walletB = new ethers.Wallet(
    "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d",
    provider
  );

  const artifactPath = path.join(
    process.cwd(),
    "artifacts/contracts/Todo.sol/Todo.json"
  );
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  const todoA = new ethers.Contract(
    "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9",
    artifact.abi,
    walletA
  );

  const todoB = new ethers.Contract(
    "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9",
    artifact.abi,
    walletB
  );

  // Wallet A adds a task
  await (await todoA.addTask("Task from wallet A")).wait();

  // Wallet B adds a task
  await (await todoB.addTask("Task from wallet B")).wait();

  // Read tasks
  console.log(
    "Wallet A task:",
    await todoA.getTask(0)
  );

  console.log(
    "Wallet B task:",
    await todoB.getTask(0)
  );
}

main().catch(console.error);
