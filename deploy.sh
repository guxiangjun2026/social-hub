#!/bin/bash

# 自动部署到 GitHub Pages 脚本
# 使用说明: 运行此脚本并按照提示操作

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}  SocialHub 自动部署到 GitHub Pages${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# 检查 git 是否安装
if ! command -v git &> /dev/null; then
    echo -e "${RED}错误: 未找到 git，请先安装 git${NC}"
    exit 1
fi

# 检查 GitHub CLI 是否安装
if ! command -v gh &> /dev/null; then
    echo -e "${YELLOW}警告: 未找到 GitHub CLI (gh)${NC}"
    echo -e "${YELLOW}请先安装 GitHub CLI:${NC}"
    echo -e "  - Windows: winget install GitHub.cli"
    echo -e "  - macOS: brew install gh"
    echo -e "  - Linux: sudo apt install gh"
    echo ""
    echo -e "${YELLOW}或者按照下方的手动部署步骤操作${NC}"
    exit 1
fi

echo -e "${GREEN}✓ GitHub CLI 已安装${NC}"

# 检查是否已认证
if ! gh auth status 2>&1 | grep -q "Logged in to github.com"; then
    echo -e "${YELLOW}请先使用 GitHub CLI 登录${NC}"
    echo -e "运行以下命令:"
    echo -e "${GREEN}  gh auth login${NC}"
    echo ""
    echo "按照提示:"
    echo "  1. 选择 GitHub.com"
    echo "  2. 选择 HTTPS"
    echo "  3. 登录你的 GitHub 账号"
    echo ""
    read -p "登录完成后按 Enter 继续..."
fi

echo -e "${GREEN}✓ 已登录 GitHub${NC}"

# 获取当前 Git 状态
if [ ! -d ".git" ]; then
    echo -e "${RED}错误: 当前目录不是 Git 仓库${NC}"
    exit 1
fi

# 获取仓库名称建议
REPO_NAME="social-hub"
GITHUB_USER="guxiangjun2026"
read -p "请输入 GitHub 仓库名称 [${REPO_NAME}]: " INPUT_REPO
REPO_NAME=${INPUT_REPO:-$REPO_NAME}

echo ""
echo -e "${BLUE}正在创建 GitHub 仓库 '${REPO_NAME}'...${NC}"

# 创建 GitHub 仓库并推送代码
if gh repo create "${REPO_NAME}" --public --source=. --push; then
    echo -e "${GREEN}✓ 仓库创建成功！${NC}"
else
    echo -e "${YELLOW}仓库可能已存在，尝试关联现有仓库...${NC}"
    # 获取用户信息
    GITHUB_USER=$(gh api user | jq -r '.login')
    git remote add origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git" 2>/dev/null || true
    git push -u origin master
fi

# 确认 GitHub 用户名
echo -e "${YELLOW}正在获取 GitHub 用户名...${NC}"
CURRENT_USER=$(gh api user 2>/dev/null | jq -r '.login' 2>/dev/null || echo "$GITHUB_USER")
GITHUB_USER=${CURRENT_USER:-$GITHUB_USER}

echo ""
echo -e "${BLUE}=========================================${NC}"
echo -e "${GREEN}  代码已成功推送到 GitHub！${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""
echo -e "📦 仓库地址: ${GREEN}https://github.com/${GITHUB_USER}/${REPO_NAME}${NC}"
echo ""
echo -e "${YELLOW}下一步: 启用 GitHub Pages${NC}"
echo ""
echo "1. 访问仓库设置页面:"
echo -e "   ${GREEN}https://github.com/${GITHUB_USER}/${REPO_NAME}/settings/pages${NC}"
echo ""
echo "2. 配置 Pages:"
echo "   - Source 选择: Deploy from a branch"
echo "   - Branch 选择: master (或 main)"
echo "   - 文件夹选择: / (root)"
echo "   - 点击 Save"
echo ""
echo "3. 等待 2-3 分钟部署完成"
echo ""
echo -e "4. 访问你的网站: ${GREEN}https://${GITHUB_USER}.github.io/${REPO_NAME}/${NC}"
echo ""

# 提示是否打开浏览器
read -p "是否现在打开仓库设置页面？(y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    if command -v open &> /dev/null; then
        open "https://github.com/${GITHUB_USER}/${REPO_NAME}/settings/pages"
    elif command -v xdg-open &> /dev/null; then
        xdg-open "https://github.com/${GITHUB_USER}/${REPO_NAME}/settings/pages"
    elif command -v start &> /dev/null; then
        start "https://github.com/${GITHUB_USER}/${REPO_NAME}/settings/pages"
    else
        echo -e "${YELLOW}请手动访问上面的链接${NC}"
    fi
fi

echo ""
echo -e "${GREEN}部署准备完成！${NC}"
