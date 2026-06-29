// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import { Todo } from "./Todo.sol";

contract TodoTest {
    Todo todo;

    function setUp() public {
        todo = new Todo();
    }

    function test_InitialTaskCountIsZero() public view {
        require(todo.getTaskCount() == 0, "task count should be zero");
    }

    function test_AddTaskIncreasesCount() public {
        todo.addTask("Learn blockchain");
        require(todo.getTaskCount() == 1, "task count should be one");
    }

    function test_TaskIsNotCompletedInitially() public {
        todo.addTask("Write smart contract");

        (, bool completed) = todo.getTask(0);
        require(!completed, "task should not be completed");
    }

    function test_CompleteTaskWorks() public {
        todo.addTask("Test completion");
        todo.completeTask(0);

        (, bool completed) = todo.getTask(0);
        require(completed, "task should be completed");
    }
}
