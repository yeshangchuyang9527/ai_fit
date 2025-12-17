package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.ChatMessage;
import org.apache.ibatis.annotations.Mapper;

/**
 * 聊天消息 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface ChatMessageMapper extends BaseMapper<ChatMessage> {
}
