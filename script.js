function updateClock() {
    const now = new Date();
    
    // الحصول على الساعات والدقائق والثواني
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    // إضافة "0" على اليسار إذا كان الرقم أقل من 10
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    // تحديث العناصر في صفحة HTML
    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
}

// تشغيل الدالة كل ثانية واحدة (1000 مللي ثانية)
setInterval(updateClock, 1000);

// استدعاء الدالة فوراً عند تحميل الصفحة حتى لا ننتظر ثانية لبدء العرض
updateClock();