import { NextRequest, NextResponse } from 'next/server';
import type { TryOnRequest, TryOnResponse } from '@/types';

// 从环境变量读取火山引擎 API 配置
const VOLCENGINE_API_URL = process.env.VOLCENGINE_API_URL || 'https://ark.cn-beijing.volces.com/api/v3/images/generations';
const API_KEY = process.env.VOLCENGINE_API_KEY || '';
const MODEL_NAME = process.env.VOLCENGINE_MODEL_NAME || 'doubao-seedream-5-0-260128';

export async function POST(request: NextRequest) {
  try {
    // 检查环境变量配置
    if (!API_KEY) {
      console.error('[Virtual Try-On] 错误: VOLCENGINE_API_KEY 未配置');
      return NextResponse.json(
        { success: false, error: '服务器配置错误，请联系管理员' },
        { status: 500 }
      );
    }

    const body: TryOnRequest = await request.json();
    const { personImage, clothingImage, clothingType } = body;

    // 验证必要参数
    if (!personImage || !clothingImage) {
      return NextResponse.json(
        { success: false, error: '请提供人物图片和服装图片' },
        { status: 400 }
      );
    }

    console.log('[Virtual Try-On] 收到请求:', {
      hasPersonImage: !!personImage,
      hasClothingImage: !!clothingImage,
      clothingType,
    });

    // 构建火山引擎 API 请求
    const volcengineRequest = {
      model: MODEL_NAME,
      prompt: '将图1的服装换为图2的服装',
      image: [personImage, clothingImage],
      sequential_image_generation: 'disabled',
      response_format: 'url',
      size: '2K',
      stream: false,
      watermark: false
    };

    console.log('[Virtual Try-On] 调用火山引擎 API...');

    // 调用火山引擎 API
    const volcengineResponse = await fetch(VOLCENGINE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify(volcengineRequest)
    });

    if (!volcengineResponse.ok) {
      const errorText = await volcengineResponse.text();
      console.error('[Virtual Try-On] 火山引擎 API 错误:', volcengineResponse.status, errorText);
      throw new Error(`API 请求失败: ${volcengineResponse.status}`);
    }

    const volcengineResult = await volcengineResponse.json();
    console.log('[Virtual Try-On] 火山引擎 API 响应:', volcengineResult);

    // 提取结果图片 URL
    if (!volcengineResult.data || !volcengineResult.data[0] || !volcengineResult.data[0].url) {
      throw new Error('API 返回格式错误');
    }

    const resultUrl = volcengineResult.data[0].url;

    const response: TryOnResponse = {
      success: true,
      resultUrl: resultUrl,
    };

    console.log('[Virtual Try-On] 请求处理成功');
    return NextResponse.json(response);

  } catch (error) {
    console.error('[Virtual Try-On] API 错误:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : '服务器错误，请稍后重试' },
      { status: 500 }
    );
  }
}
