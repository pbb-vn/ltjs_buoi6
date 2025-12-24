let stocks = [true, false, true];

let itNhatMotSanPhamHetHang = stocks.some(a => a==false);
let tatCaSanPhamConHang = stocks.every(b => b==true)
console.log(itNhatMotSanPhamHetHang);
console.log(tatCaSanPhamConHang);