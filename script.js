
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('DOMContentLoaded', () => {
    // وضعیت اصلی زبان سایت
    let isFa = true;

    // دکمه زبان اصلی
    const langBtn = document.getElementById('lang-toggle');
    const html = document.documentElement;
    const flagIcon = document.getElementById('flag-icon');
    const userName = document.getElementById('user-name');

    // همه عناصر lang-text سایت
    const langTexts = document.querySelectorAll('.lang-text');

    // لینک تک‌خطی مستقل
    const projectLinkItem = document.querySelector('#project-link .lang-link a');
    let isFaLink = true; // وضعیت زبان برای لینک تک‌خطی

    const textFA = '<i class="fas fa-external-link-alt"></i> لینک: پروژه فروشگاه آنلاین با پنل مدیریت';
    const textEN = '<i class="fas fa-external-link-alt"></i> Link: Online shop project with admin panel';

    langBtn.addEventListener('click', () => {
        // سوئیچ زبان اصلی سایت
        isFa = !isFa;
        html.setAttribute('lang', isFa ? 'fa' : 'en');
        html.setAttribute('dir', isFa ? 'rtl' : 'ltr');
        flagIcon.src = isFa ? 'https://flagcdn.com/w40/ir.png' : 'https://flagcdn.com/w40/gb.png';
        userName.textContent = isFa ? 'محمد مهدی صالحی گلبار' : 'Mohammad Mehdi Salehi Golbar';

        langTexts.forEach(el => {
            if (el.dataset.fa && el.dataset.en) {
                el.innerHTML = isFa ? el.dataset.fa : el.dataset.en;
            } else {
                el.textContent = el.textContent; // بقیه عناصر بدون data-fa/en دست‌نخورده
            }
        });

        // سوئیچ لینک تک‌خطی مستقل
        if (projectLinkItem) {
            if (isFaLink) {
                projectLinkItem.innerHTML = textEN;
                projectLinkItem.parentElement.style.direction = 'ltr';
            } else {
                projectLinkItem.innerHTML = textFA;
                projectLinkItem.parentElement.style.direction = 'rtl';
            }
            isFaLink = !isFaLink;
        }
    });
});

    
    const body = document.body;
    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const langBtn = document.getElementById('lang-toggle');
    const flagIcon = document.getElementById('flag-icon');
    const colorMenuBtn = document.getElementById('color-menu-btn');
    const colorDropdown = document.getElementById('color-dropdown');
    const colorOptions = document.querySelectorAll('.color-option');
    const langTexts = document.querySelectorAll('.lang-text');
    const userName = document.getElementById('user-name');

    themeBtn.onclick = () => {
        body.classList.toggle('dark-theme');
        const icon = themeBtn.querySelector('i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    };

    colorMenuBtn.onclick = (e) => {
        e.stopPropagation();
        colorDropdown.classList.toggle('show');
    };

    colorOptions.forEach(opt => {
        opt.onclick = () => {
            body.setAttribute('data-accent', opt.dataset.color);
            colorDropdown.classList.remove('show');
        };
    });

    let isFa = true;
    langBtn.onclick = () => {
        isFa = !isFa;
        html.setAttribute('lang', isFa ? 'fa' : 'en');
        html.setAttribute('dir', isFa ? 'rtl' : 'ltr');
        flagIcon.src = isFa ? 'https://flagcdn.com/w40/ir.png' : 'https://flagcdn.com/w40/gb.png';
        userName.textContent = isFa ? 'محمد مهدی صالحی گلبار' : 'Mohammad Mehdi Salehi Golbar';

        langTexts.forEach(el => {
            const content = isFa ? el.dataset.fa : el.dataset.en;
            if (el.tagName === 'UL') el.innerHTML = content;
            else el.textContent = content;
        });
    };

    window.onclick = () => colorDropdown.classList.remove('show');
});



