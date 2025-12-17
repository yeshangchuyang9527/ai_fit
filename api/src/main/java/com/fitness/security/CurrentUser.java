package com.fitness.security;

import java.lang.annotation.*;

/**
 * 当前用户注解
 * 用于在Controller方法参数中注入当前登录用户ID
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Target(ElementType.PARAMETER)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface CurrentUser {
}
