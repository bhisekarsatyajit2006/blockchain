// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Todo {
    struct Task {
        string text;
        bool completed;
    }

    mapping(address => Task[]) private userTasks;

    event TaskAdded(address indexed user, uint indexed index, string text);
    event TaskCompleted(address indexed user, uint indexed index);

    function addTask(string memory _text) public {
        userTasks[msg.sender].push(
            Task({
                text: _text,
                completed: false
            })
        );

        emit TaskAdded(
            msg.sender,
            userTasks[msg.sender].length - 1,
            _text
        );
    }

    function completeTask(uint _index) public {
        require(
            _index < userTasks[msg.sender].length,
            "Task does not exist"
        );

        Task storage task = userTasks[msg.sender][_index];
        require(!task.completed, "Task already completed");

        task.completed = true;

        emit TaskCompleted(msg.sender, _index);
    }

    function getTaskCount() public view returns (uint) {
        return userTasks[msg.sender].length;
    }

    function getTask(uint _index)
        public
        view
        returns (string memory, bool)
    {
        require(
            _index < userTasks[msg.sender].length,
            "Task does not exist"
        );

        Task memory task = userTasks[msg.sender][_index];
        return (task.text, task.completed);
    }
}
