// 宿舍回忆网站 - JavaScript功能实现

// 全局变量
let currentScore = 0;
const totalQuestions = 5; // 总题目数

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// 网站初始化函数
function initializeWebsite() {
    setupNavigation();
    setupRoommateCards();
    setupCampusMap();
    setupQuiz();
    setupGuessGame();
    setupBlackHistory();
    setupTimeline();
    setupWishStars();
    setupPopup();
}

// 导航栏切换功能
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有激活状态
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // 添加当前激活状态
            this.classList.add('active');
            const targetSection = document.getElementById(this.dataset.section);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // 平滑滚动到顶部
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
}

// 舍友档案卡交互效果
function setupRoommateCards() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        });
        
        // 点击卡片显示详细信息
        card.addEventListener('click', function() {
            const nickname = this.querySelector('.nickname').textContent;
            showPopup(`${nickname}的详细信息已展开！`);
        });
    });
}

// 校园地图标记交互
function setupCampusMap() {
    const markers = document.querySelectorAll('.marker');
    
    markers.forEach(marker => {
        marker.addEventListener('click', function() {
            const location = this.dataset.location;
            const stories = {
                '图书馆': '在这里我们一起通宵复习，咖啡喝到天亮！',
                '食堂': '每天最期待的地方，四张嘴抢一碗泡面',
                '操场': '晚上跑步减肥，结果跑完又去吃夜宵',
                '教学楼': '上课睡觉被偷拍的黑历史诞生地'
            };
            
            showPopup(`📍 ${location}: ${stories[location]}`);
        });
    });
}

// 默契测试题功能
function setupQuiz() {
    const options = document.querySelectorAll('.option');
    const scoreDisplay = document.querySelector('.score');
    
    options.forEach(option => {
        option.addEventListener('click', function() {
            const isCorrect = this.dataset.correct === 'true';
            const questionNumber = this.closest('.quiz-item').dataset.question;
            
            // 禁用所有选项，防止重复点击
            const allOptions = this.closest('.options').querySelectorAll('.option');
            allOptions.forEach(opt => {
                opt.disabled = true;
                opt.style.opacity = '0.6';
            });
            
            // 显示答案反馈
            if (isCorrect) {
                this.style.background = '#27AE60';
                this.style.color = 'white';
                currentScore++;
                showPopup('✓ 答对了！你们真有默契！', 2000);
            } else {
                this.style.background = '#E74C3C';
                this.style.color = 'white';
                showPopup('× 答错了，再想想看！', 2000);
            }
            
            // 更新分数显示
            scoreDisplay.textContent = currentScore;
            
            // 检查是否完成所有题目
            checkQuizCompletion();
        });
    });
}

// 检查测试题完成情况
function checkQuizCompletion() {
    const answeredQuestions = document.querySelectorAll('.option:disabled').length / 3; // 每个问题3个选项
    const totalQuizItems = document.querySelectorAll('.quiz-item').length;
    
    if (answeredQuestions === totalQuizItems) {
        const percentage = Math.round((currentScore / totalQuizItems) * 100);
        let message = '';
        
        if (percentage >= 80) {
            message = `🎉 太棒了！默契度${percentage}%，你们真是最佳室友！`;
        } else if (percentage >= 60) {
            message = `👍 不错哦！默契度${percentage}%，继续加油！`;
        } else {
            message = `😅 默契度${percentage}%，要多了解彼此哦！`;
        }
        
        setTimeout(() => {
            showPopup(message, 3000);
        }, 500);
    }
}

// 舍友猜猜猜游戏
function setupGuessGame() {
    const guessOptions = document.querySelectorAll('.guess-option');
    
    guessOptions.forEach(option => {
        option.addEventListener('click', function() {
            const isCorrect = this.dataset.correct === 'true';
            
            if (isCorrect) {
                this.style.background = '#27AE60';
                this.style.color = 'white';
                showPopup('🎯 猜对啦！这是睡在上铺的小李！', 2500);
            } else {
                this.style.background = '#E74C3C';
                this.style.color = 'white';
                showPopup('😅 猜错了，再仔细看看！', 2500);
            }
            
            // 禁用所有选项
            const allOptions = this.closest('.guess-options').querySelectorAll('.guess-option');
            allOptions.forEach(opt => {
                opt.disabled = true;
                opt.style.opacity = '0.6';
            });
        });
    });
}

// 宿舍黑历史墙吐槽功能
function setupBlackHistory() {
    const roastButtons = document.querySelectorAll('.roast-btn');
    const roastMessages = [
        '这张照片够笑四年！',
        '黑历史+1，已收藏！',
        '求原图，我要做表情包！',
        '这照片我能笑到毕业！',
        '已截图，准备勒索！',
        '这照片值一顿火锅！'
    ];
    
    roastButtons.forEach(button => {
        button.addEventListener('click', function() {
            const randomMessage = roastMessages[Math.floor(Math.random() * roastMessages.length)];
            showPopup(`😂 ${randomMessage}`, 2000);
            
            // 添加点击效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// 时光轴交互效果
function setupTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const dot = this.querySelector('.timeline-dot');
            dot.style.background = '#E74C3C';
            dot.style.transform = 'translateY(-50%) scale(1.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            const dot = this.querySelector('.timeline-dot');
            dot.style.background = '#2980B9';
            dot.style.transform = 'translateY(-50%) scale(1)';
        });
        
        // 点击时间节点显示更多信息
        item.addEventListener('click', function() {
            const year = this.dataset.year;
            const title = this.querySelector('h4').textContent;
            showPopup(`📅 ${title} - 点击查看完整相册`, 2500);
        });
    });
}

// 未来心愿单交互
function setupWishStars() {
    const wishStars = document.querySelectorAll('.wish-star');
    const wishMessages = {
        '1': '希望小王考研上岸！',
        '2': '愿大家都能找到好工作！',
        '3': '期待十年后还能聚在一起！',
        '4': '希望宿舍友谊长存！',
        '5': '愿大家身体健康，天天开心！'
    };
    
    wishStars.forEach(star => {
        const wishId = star.dataset.wish;
        star.dataset.wishText = wishMessages[wishId] || '许愿星闪闪发光！';
        
        star.addEventListener('click', function() {
            showPopup(`✨ ${this.dataset.wishText}`, 3000);
            
            // 添加点击动画
            this.style.animation = 'wishPulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
}

// 弹出提示框功能
function setupPopup() {
    const popup = document.getElementById('popup');
    const popupMessage = popup.querySelector('.popup-message');
    const popupClose = popup.querySelector('.popup-close');
    
    // 关闭按钮事件
    popupClose.addEventListener('click', function() {
        hidePopup();
    });
    
    // 点击背景关闭
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            hidePopup();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popup.style.display === 'block') {
            hidePopup();
        }
    });
}

// 显示弹出提示
function showPopup(message, duration = 3000) {
    const popup = document.getElementById('popup');
    const popupMessage = popup.querySelector('.popup-message');
    
    popupMessage.textContent = message;
    popup.style.display = 'block';
    
    // 自动关闭（如果指定了持续时间）
    if (duration > 0) {
        setTimeout(() => {
            hidePopup();
        }, duration);
    }
}

// 隐藏弹出提示
function hidePopup() {
    const popup = document.getElementById('popup');
    popup.style.display = 'none';
}

// 添加心愿星脉冲动画
const style = document.createElement('style');
style.textContent = `
    @keyframes wishPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.5); }
        100% { transform: scale(1); }
    }
    
    .wish-star {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .wish-star:hover {
        filter: brightness(1.2);
    }
`;
document.head.appendChild(style);

// 页面加载完成后的初始化提示
window.addEventListener('load', function() {
    setTimeout(() => {
        showPopup('🏠 欢迎来到102宿舍回忆录！', 3000);
    }, 1000);
});

// 添加滚动效果监听
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// 重置游戏功能（可选扩展）
function resetGames() {
    currentScore = 0;
    document.querySelector('.score').textContent = '0';
    
    // 重置所有选项
    const allOptions = document.querySelectorAll('.option, .guess-option');
    allOptions.forEach(option => {
        option.disabled = false;
        option.style.opacity = '1';
        option.style.background = '#F9E79F';
        option.style.color = '#333';
    });
    
    showPopup('🔄 游戏已重置，重新开始挑战吧！', 2000);
}

// 导出函数供全局使用（如果需要）
window.resetGames = resetGames;