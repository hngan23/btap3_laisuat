function tinhLaiSuat() {
    const p = parseFloat(document.getElementById("tienVay").value);
    const r = parseFloat(document.getElementById("laiSuat").value);
    const n = parseFloat(document.getElementById("soNam").value);

    if (isNaN(p) || isNaN(r) || isNaN(n) || p < 0 || r < 0 || n < 0) {
        document.getElementById("ketQua").innerText = "Vui lòng nhập số hợp lệ.";
        return;
    }

    const tongTien = p + p * (r / 100) * n;
    document.getElementById("ketQua").innerText =
        `Số tiền phải trả sau ${n} năm là: ${tongTien} (triệu đồng)`;
}

document.getElementById("btnTinh").addEventListener("click", tinhLaiSuat);