package com.tasks.tasksApi.repository;

import com.tasks.tasksApi.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
}
