import { ethers } from "ethers";
import fs from "fs";
import path from "path";

async function main() {
  // 1. Connect to local Hardhat node
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

  // 2. Use Account #0 private key (local only)
  const wallet = new ethers.Wallet(
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    provider
  );

  // 3. Load compiled contract
  const artifactPath = path.join(
    process.cwd(),
    "artifacts/contracts/Todo.sol/Todo.json"
  );
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  // 4. Deploy
  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    wallet
  );

  const contract = await factory.deploy();
  await contract.waitForDeployment();

  console.log("Todo deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
