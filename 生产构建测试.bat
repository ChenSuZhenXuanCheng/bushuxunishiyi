@echo off
chcp 65001 >nul
echo ========================================
echo   虚拟试衣项目 - 生产构建测试
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 清理环境...
if exist "node_modules" (
    echo 删除 node_modules...
    rmdir /s /q "node_modules"
)
if exist "package-lock.json" (
    echo 删除 package-lock.json...
    del "package-lock.json"
)
if exist ".next" (
    echo 删除 .next...
    rmdir /s /q ".next"
)

echo.
echo [2/3] 安装依赖...
call npm install
if errorlevel 1 (
    echo ❌ 依赖安装失败
    pause
    exit /b 1
)
echo ✅ 依赖安装成功

echo.
echo [3/3] 构建生产版本...
call npm run build
if errorlevel 1 (
    echo ❌ 构建失败
    pause
    exit /b 1
)
echo ✅ 构建成功！

echo.
echo ========================================
echo   构建完成！
echo   可以运行 npm start 测试生产版本
echo   或部署到 Vercel、Netlify 等平台
echo ========================================
echo.
pause
