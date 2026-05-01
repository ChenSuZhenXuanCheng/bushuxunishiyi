// ==================== 虚拟试衣相关 ====================

// 服装类型
export type ClothingType = 'top' | 'bottom' | 'dress';

// 虚拟试衣请求
export interface TryOnRequest {
  personImage: string;  // 人物图片（base64 或 URL）
  clothingImage: string; // 服装图片（base64 或 URL）
  clothingType?: ClothingType; // 服装类型
}

// 虚拟试衣响应
export interface TryOnResponse {
  success: boolean;
  resultUrl?: string;  // 结果图片 URL
  error?: string;      // 错误信息
}
