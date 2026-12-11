
function loadAdminStats() {

    // خواندن اشتراک‌گذاری‌ها از حافظه مرورگر
    const shares = JSON.parse(
        localStorage.getItem("shares") || "[]"
    );

    // نمایش تعداد اشتراک‌گذاری‌ها
    document.getElementById("totalShares").textContent =
        shares.length;
}

loadAdminStats();
