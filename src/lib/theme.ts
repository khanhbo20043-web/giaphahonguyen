/** Khóa lưu lựa chọn sáng/tối và script chạy trước khi trang hiện ra (tránh nháy màu). */
export const THEME_KEY = "gia-pha-theme";

export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
