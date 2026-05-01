@echo off
chcp 65001 >nul
echo ========================================
echo   虚拟试衣项目 - 一键启动
echo ========================================
echo.

cd /d "%~dp0"

echo [1/4] 检查 Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 未找到 Node.js，请先安装: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js 已安装

echo.
echo [2/4] 检查依赖...
if not exist "node_modules" (
    echo 📦 正在安装依赖...
    call npm install
    if errorlevel 1 (
        echo ❌ 依赖安装失败
        pause
        exit /b 1
    )
) else (
    echo ✅ 依赖已存在
)

echo.
echo [3/4] 清理旧的构建...
if exist ".next" (
    rmdir /s /q ".next"
)

echo.
echo [4/4] 启动开发服务器...
echo.
echo ========================================
echo   服务器启动中...
echo   请访问: http://localhost:3000
echo ========================================
echo.
call npm run dev

pause
