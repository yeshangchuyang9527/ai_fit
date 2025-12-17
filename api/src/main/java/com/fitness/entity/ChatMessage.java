package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 聊天消息实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_chat_messages")
public class ChatMessage {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    private String role;
    private String content;
    private String aiModel;
    private Integer tokenCount;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
