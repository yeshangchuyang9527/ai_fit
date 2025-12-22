# OpenAPI AI 人格参数集成指南

本文档说明如何在现有的 [`openapi.yaml`](api/openapi.yaml:1) 中集成 AI 人格参数支持。

---

## 📋 需要修改的位置

### 1. 在 UserVO Schema 中添加 aiPersona 字段

在 `components.schemas.UserVO` 中添加：

```yaml
UserVO:
  type: object
  properties:
    id:
      type: integer
      format: int64
      description: 用户ID
      example: 1001
    nickname:
      type: string
      description: 昵称
      example: "健身达人"
    # ... 其他现有字段 ...
    
    # 新增字段
    aiPersona:
      type: string
      description: AI助手人格类型（BRO-兄弟型，COMPANION-温和陪伴型）
      enum: [BRO, COMPANION]
      default: COMPANION
      example: "COMPANION"
    
    createdAt:
      type: string
      format: date-time
      description: 创建时间
      example: "2024-01-01T10:00:00"
```

### 2. 在 UserUpdateRequest Schema 中添加 aiPersona 字段

在 `components.schemas.UserUpdateRequest` 中添加：

```yaml
UserUpdateRequest:
  type: object
  properties:
    nickname:
      type: string
      description: 昵称
      example: "健身新手"
    # ... 其他现有字段 ...
    
    # 新增字段
    aiPersona:
      type: string
      description: AI助手人格类型
      enum: [BRO, COMPANION]
      example: "BRO"
```

### 3. 在 ChatRequest Schema 中添加 persona 字段

找到 `components.schemas.ChatRequest` 并修改为：

```yaml
ChatRequest:
  type: object
  required:
    - message
  properties:
    message:
      type: string
      description: 用户消息
      example: "我想增肌，应该怎么安排训练计划？"
    context:
      type: string
      description: 上下文信息
      example: "用户信息：身高175cm，体重70kg，健身经验1年"
    
    # 新增字段
    persona:
      type: string
      description: |
        AI人格类型（可选）
        - BRO: 兄弟型 - 直接、简洁、不废话，适合健身老手
        - COMPANION: 温和陪伴型 - 温和、稳定、有陪伴感，适合新手
        如不指定，则使用用户设置的默认人格
      enum: [BRO, COMPANION]
      example: "BRO"
```

### 4. 更新 AI 聊天接口的描述

在 `/api/chat` 和 `/api/chat/stream` 接口的 description 中添加人格说明：

```yaml
/api/chat:
  post:
    tags:
      - AI 聊天接口
    summary: AI 聊天
    description: |
      与 AI 健身助手进行对话咨询
      
      **AI 人格支持**：
      - 可在请求中指定 persona 参数选择对话风格
      - BRO（兄弟型）：直接、简洁、不废话
      - COMPANION（温和陪伴型）：温和、稳定、有陪伴感
      - 如不指定，使用用户设置的默认人格
      
      详见：[AI_PERSONA_PROMPTS.md](api/AI_PERSONA_PROMPTS.md:1)
    operationId: chat
    # ... 其余配置保持不变 ...
```

---

## 🔧 完整的修改示例

### ChatRequest 完整定义

```yaml
ChatRequest:
  type: object
  required:
    - message
  properties:
    message:
      type: string
      description: 用户消息
      minLength: 1
      maxLength: 2000
      example: "我想增肌，应该怎么安排训练计划？"
    
    context:
      type: string
      description: 上下文信息（可选）
      maxLength: 5000
      example: "用户信息：身高175cm，体重70kg，健身经验1年"
    
    persona:
      type: string
      description: |
        AI人格类型（可选）
        
        **BRO（兄弟型）**
        - 风格：直接、简洁、不废话
        - 称呼：兄弟、bro
        - 适合：健身老手、抗拒说教的人
        
        **COMPANION（温和陪伴型）**
        - 风格：温和、稳定、有陪伴感
        - 称呼：你
        - 适合：健身新手、对压力敏感的人
        
        如不指定，则使用用户设置的默认人格（默认为 COMPANION）
      enum: [BRO, COMPANION]
      example: "BRO"
```

### ChatResponse 完整定义

```yaml
ChatResponse:
  type: object
  properties:
    message:
      type: string
      description: AI回复消息
      example: "根据您的情况，建议采用分化训练..."
    
    role:
      type: string
      description: 角色（assistant）
      example: "assistant"
    
    persona:
      type: string
      description: 使用的AI人格类型
      enum: [BRO, COMPANION]
      example: "BRO"
    
    tokenCount:
      type: integer
      description: Token消耗数量
      example: 150
```

---

## 📝 API 请求示例

### 1. 使用默认人格（用户设置）

```bash
curl -X POST https://api.aifitness.com/api/chat \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "今天只练了20分钟就累了"
  }'
```

### 2. 指定使用兄弟型人格

```bash
curl -X POST https://api.aifitness.com/api/chat \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "今天只练了20分钟就累了",
    "persona": "BRO"
  }'
```

响应示例：
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "message": "20分钟也是练，兄弟。记下来就行。\n\n你现在的节奏是什么样的？如果想调整，咱们可以聊聊。",
    "role": "assistant",
    "persona": "BRO",
    "tokenCount": 45
  },
  "timestamp": 1703001234567
}
```

### 3. 指定使用温和陪伴型人格

```bash
curl -X POST https://api.aifitness.com/api/chat \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "今天只练了20分钟就累了",
    "persona": "COMPANION"
  }'
```

响应示例：
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "message": "20分钟也很好呀，你已经开始了。\n\n如果感觉累，可以慢慢来。按你现在的状态，这个节奏挺合适的。",
    "role": "assistant",
    "persona": "COMPANION",
    "tokenCount": 42
  },
  "timestamp": 1703001234567
}
```

### 4. 更新用户的默认人格设置

```bash
curl -X PUT https://api.aifitness.com/api/users/me \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "aiPersona": "BRO"
  }'
```

---

## 🗄️ 数据库变更

### SQL 脚本

```sql
-- 在 users 表中添加 ai_persona 字段
ALTER TABLE users 
ADD COLUMN ai_persona VARCHAR(20) DEFAULT 'COMPANION' 
COMMENT 'AI助手人格类型：BRO-兄弟型，COMPANION-温和陪伴型';

-- 添加检查约束
ALTER TABLE users 
ADD CONSTRAINT chk_ai_persona 
CHECK (ai_persona IN ('BRO', 'COMPANION'));

-- 为现有用户设置默认值
UPDATE users 
SET ai_persona = 'COMPANION' 
WHERE ai_persona IS NULL;
```

---

## 🎯 前端集成示例

### TypeScript 类型定义

```typescript
// types/chat.ts
export type AIPersona = 'BRO' | 'COMPANION';

export interface ChatRequest {
  message: string;
  context?: string;
  persona?: AIPersona;
}

export interface ChatResponse {
  message: string;
  role: 'assistant';
  persona: AIPersona;
  tokenCount: number;
}

// types/user.ts
export interface User {
  id: number;
  nickname: string;
  // ... 其他字段
  aiPersona: AIPersona;
  createdAt: string;
}

export interface UserUpdateRequest {
  nickname?: string;
  // ... 其他字段
  aiPersona?: AIPersona;
}
```

### API 调用示例

```typescript
// services/chatService.ts
import { ChatRequest, ChatResponse } from '@/types/chat';

export const chatService = {
  // 发送聊天消息
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`,
      },
      body: JSON.stringify(request),
    });
    
    const result = await response.json();
    return result.data;
  },
  
  // 使用指定人格发送消息
  async sendMessageWithPersona(
    message: string, 
    persona: AIPersona
  ): Promise<ChatResponse> {
    return this.sendMessage({ message, persona });
  },
};

// services/userService.ts
export const userService = {
  // 更新用户的默认AI人格
  async updateAIPersona(persona: AIPersona): Promise<void> {
    await fetch('/api/users/me', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ aiPersona: persona }),
    });
  },
};
```

### React 组件示例

```typescript
// components/PersonaSelector.tsx
import { useState } from 'react';
import { AIPersona } from '@/types/chat';
import { userService } from '@/services/userService';

export const PersonaSelector = () => {
  const [persona, setPersona] = useState<AIPersona>('COMPANION');
  const [loading, setLoading] = useState(false);

  const handleChange = async (newPersona: AIPersona) => {
    setLoading(true);
    try {
      await userService.updateAIPersona(newPersona);
      setPersona(newPersona);
      // 显示成功提示
    } catch (error) {
      // 显示错误提示
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="persona-selector">
      <h3>AI 助手风格</h3>
      <div className="options">
        <label className={persona === 'BRO' ? 'active' : ''}>
          <input
            type="radio"
            value="BRO"
            checked={persona === 'BRO'}
            onChange={() => handleChange('BRO')}
            disabled={loading}
          />
          <div>
            <strong>兄弟型</strong>
            <p>直接、简洁、不废话</p>
          </div>
        </label>
        
        <label className={persona === 'COMPANION' ? 'active' : ''}>
          <input
            type="radio"
            value="COMPANION"
            checked={persona === 'COMPANION'}
            onChange={() => handleChange('COMPANION')}
            disabled={loading}
          />
          <div>
            <strong>温和陪伴型</strong>
            <p>温和、稳定、有陪伴感</p>
          </div>
        </label>
      </div>
    </div>
  );
};
```

---

## ✅ 集成检查清单

- [ ] 在 `UserVO` Schema 中添加 `aiPersona` 字段
- [ ] 在 `UserUpdateRequest` Schema 中添加 `aiPersona` 字段
- [ ] 在 `ChatRequest` Schema 中添加 `persona` 字段
- [ ] 在 `ChatResponse` Schema 中添加 `persona` 字段
- [ ] 更新 AI 聊天接口的描述文档
- [ ] 执行数据库变更脚本
- [ ] 更新后端 User 实体类
- [ ] 实现 AI Service 中的人格选择逻辑
- [ ] 更新前端类型定义
- [ ] 实现前端人格选择组件
- [ ] 更新 API 文档和示例
- [ ] 进行集成测试

---

## 📚 相关文档

- [AI_PERSONA_PROMPTS.md](api/AI_PERSONA_PROMPTS.md:1) - AI 人格 Prompt 完整定义
- [API_EXTENSIONS_SUMMARY.md](api/API_EXTENSIONS_SUMMARY.md:1) - API 扩展接口清单
- [openapi.yaml](api/openapi.yaml:1) - OpenAPI 主文档

---

**文档版本**: 1.0.0  
**最后更新**: 2024-12-22  
**维护者**: AI Fitness Team