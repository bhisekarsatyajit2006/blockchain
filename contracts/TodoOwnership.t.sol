// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import { Todo } from "./Todo.sol";

contract User {
    Todo todo;

    constructor(Todo _todo) {
        todo = _todo;
    }

    function add(string memory text) public {
        todo.addTask(text);
    }

    function complete(uint index) public {
        todo.completeTask(index);
    }

    function get(uint index) public view returns (string memory, bool) {
        return todo.getTask(index);
    }

    function count() public view returns (uint) {
        return todo.getTaskCount();
    }
}

contract TodoOwnershipTest {
    Todo todo;
    User userA;
    User userB;

    function setUp() public {
        todo = new Todo();
        userA = new User(todo);
        userB = new User(todo);
    }

    function test_UserHasOwnTaskList() public {
        userA.add("Task A");
        userB.add("Task B");

        (string memory a, ) = userA.get(0);
        (string memory b, ) = userB.get(0);

        require(
            keccak256(bytes(a)) == keccak256(bytes("Task A")),
            "userA task mismatch"
        );

        require(
            keccak256(bytes(b)) == keccak256(bytes("Task B")),
            "userB task mismatch"
        );
    }

    function test_UserCannotAccessOthersTasks() public {
        userA.add("Private");

        bool reverted = false;
        try userB.get(0) {
            reverted = false;
        } catch {
            reverted = true;
        }

        require(reverted, "userB should not access userA tasks");
    }
}
