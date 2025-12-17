package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.entity.Exercise;
import com.fitness.service.IExerciseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 动作库控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "动作库接口")
@RestController
@RequestMapping("/api/exercises")
public class ExerciseController {

    private final IExerciseService exerciseService;

    public ExerciseController(IExerciseService exerciseService) {
        this.exerciseService = exerciseService;
    }

    @Operation(summary = "获取动作列表")
    @GetMapping
    public Result<List<Exercise>> getExercises(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String targetMuscles,
            @RequestParam(required = false) String difficultyLevel) {
        List<Exercise> exercises = exerciseService.getExercises(category, targetMuscles, difficultyLevel);
        return Result.success(exercises);
    }

    @Operation(summary = "获取动作详情")
    @GetMapping("/{exerciseId}")
    public Result<Exercise> getExerciseDetail(@PathVariable Long exerciseId) {
        Exercise exercise = exerciseService.getExerciseDetail(exerciseId);
        return Result.success(exercise);
    }

    @Operation(summary = "搜索动作")
    @GetMapping("/search")
    public Result<List<Exercise>> searchExercises(@RequestParam String keyword) {
        List<Exercise> exercises = exerciseService.searchExercises(keyword);
        return Result.success(exercises);
    }
}
