// ============================================================
// Mr Sam — Lark Base Demo | app.js
// ============================================================

// ---- DATA: Table definitions + sample rows ----

const TABLES = {
    '1.1': {
        id: '1.1', name: '1.1 Danh Mục Khách Hàng', module: 'master', moduleLabel: 'Master Data',
        icon: 'KH', recordCount: 14,
        columns: [
            { key: 'ma_kh', label: 'Mã KH', type: 'primary' },
            { key: 'ten_cty', label: 'Tên Công Ty', type: 'text' },
            { key: 'mst', label: 'MST', type: 'text' },
            { key: 'sdt', label: 'Số Điện Thoại', type: 'phone' },
            { key: 'nguoi_lh', label: 'Người Liên Hệ', type: 'text' },
            { key: 'phan_khuc', label: 'Phân Khúc', type: 'formula', tag: true },
            { key: 'tong_phai_thu', label: 'Tổng Phải Thu', type: 'rollup', format: 'currency' },
            { key: 'tong_da_thu', label: 'Tổng Đã Thu', type: 'rollup', format: 'currency' },
            { key: 'cong_no', label: 'Công Nợ', type: 'formula', format: 'currency' },
            { key: 'link_dh', label: '↔ Đơn Hàng Bán', type: 'duplex' },
        ],
        rows: [
            { ma_kh: 'KH-TTD', ten_cty: 'Công Ty TNHH Trường Thành', mst: '0312345678', sdt: '0901234567', nguoi_lh: 'Anh Hùng', phan_khuc: 'VIP', tong_phai_thu: 285000000, tong_da_thu: 230000000, cong_no: 55000000, link_dh: 'DH-2603-001, DH-2602-005' },
            { ma_kh: 'KH-RDS', ten_cty: 'Công Ty CP RDS Việt Nam', mst: '0301234567', sdt: '0912345678', nguoi_lh: 'Chị Lan', phan_khuc: 'Sỉ', tong_phai_thu: 152000000, tong_da_thu: 152000000, cong_no: 0, link_dh: 'DH-2603-002' },
            { ma_kh: 'KH-GOS', ten_cty: 'Công Ty TNHH May Mặc GOS', mst: '0314567890', sdt: '0934567890', nguoi_lh: 'Anh Minh', phan_khuc: 'Sỉ', tong_phai_thu: 98000000, tong_da_thu: 75000000, cong_no: 23000000, link_dh: 'DH-2603-003' },
            { ma_kh: 'KH-DK', ten_cty: 'Công Ty TNHH Đại Kim', mst: '0316789012', sdt: '0956789012', nguoi_lh: 'Chị Thảo', phan_khuc: 'Lẻ', tong_phai_thu: 32000000, tong_da_thu: 32000000, cong_no: 0, link_dh: 'DH-2601-010' },
            { ma_kh: 'KH-TMC', ten_cty: 'Công Ty TNHH TM TMC', mst: '0318901234', sdt: '0978901234', nguoi_lh: 'Anh Phong', phan_khuc: 'VIP', tong_phai_thu: 420000000, tong_da_thu: 380000000, cong_no: 40000000, link_dh: 'DH-2603-004, DH-2602-008' },
        ]
    },
    '1.2': {
        id: '1.2', name: '1.2 Danh Mục Giá Sản Phẩm', module: 'master', moduleLabel: 'Master Data',
        icon: 'SP', recordCount: 229,
        columns: [
            { key: 'ma_sp', label: 'Mã SP', type: 'primary' },
            { key: 'ten_sp', label: 'Tên Sản Phẩm', type: 'text' },
            { key: 'danh_muc', label: 'Danh Mục', type: 'select' },
            { key: 'mau_sac', label: 'Màu Sắc', type: 'select' },
            { key: 'dvt', label: 'ĐVT', type: 'select' },
            { key: 'gia_nhap', label: 'Giá Nhập', type: 'number', format: 'currency' },
            { key: 'gia_ban', label: 'Giá Bán', type: 'number', format: 'currency' },
            { key: 'loi_nhuan_pct', label: '% Lợi Nhuận', type: 'formula' },
            { key: 'moq', label: 'MOQ', type: 'number' },
            { key: 'tg_giao', label: 'TG Giao Hàng', type: 'text' },
        ],
        rows: [
            { ma_sp: 'HT5020-02', ten_sp: 'Chỉ may Polyester 40/2', danh_muc: 'Ngũ kim', mau_sac: 'Trắng', dvt: 'Cuộn', gia_nhap: 45000, gia_ban: 58000, loi_nhuan_pct: '28.9%', moq: 100, tg_giao: '7 ngày' },
            { ma_sp: 'HD6011-17', ten_sp: 'Dây kéo nhựa #5', danh_muc: 'Dây kéo/đầu kéo', mau_sac: 'Đen', dvt: 'Mét', gia_nhap: 12000, gia_ban: 16500, loi_nhuan_pct: '37.5%', moq: 500, tg_giao: '10 ngày' },
            { ma_sp: 'W8119-01', ten_sp: 'Dây thun 3cm', danh_muc: 'Dây thun', mau_sac: 'Trắng', dvt: 'Mét', gia_nhap: 8500, gia_ban: 12000, loi_nhuan_pct: '41.2%', moq: 200, tg_giao: '5 ngày' },
            { ma_sp: 'BK3044-05', ten_sp: 'Khóa kéo kim loại #3', danh_muc: 'Ngũ kim', mau_sac: 'Bạc', dvt: 'Cái', gia_nhap: 3200, gia_ban: 4500, loi_nhuan_pct: '40.6%', moq: 1000, tg_giao: '15 ngày' },
            { ma_sp: 'VN2050-08', ten_sp: 'Dây viền cotton', danh_muc: 'Dây viền', mau_sac: 'Đỏ', dvt: 'Mét', gia_nhap: 5500, gia_ban: 7800, loi_nhuan_pct: '41.8%', moq: 300, tg_giao: '7 ngày' },
            { ma_sp: 'MT1020-03', ten_sp: 'Mút dây 2mm', danh_muc: 'Mút dây', mau_sac: 'Trắng', dvt: 'Mét', gia_nhap: 6000, gia_ban: 8500, loi_nhuan_pct: '41.7%', moq: 200, tg_giao: '5 ngày' },
            { ma_sp: 'BL4015-12', ten_sp: 'Băng lông gai 2.5cm', danh_muc: 'Băng lông/gai', mau_sac: 'Đen', dvt: 'Mét', gia_nhap: 9000, gia_ban: 13000, loi_nhuan_pct: '44.4%', moq: 100, tg_giao: '7 ngày' },
            { ma_sp: 'CN7022-06', ten_sp: 'Cúc nút nhựa 12mm', danh_muc: 'Ngũ kim', mau_sac: 'Nâu', dvt: 'Cái', gia_nhap: 150, gia_ban: 250, loi_nhuan_pct: '66.7%', moq: 5000, tg_giao: '10 ngày' },
        ]
    },
    '1.3': {
        id: '1.3', name: '1.3 Danh Mục Nhà Cung Cấp', module: 'master', moduleLabel: 'Master Data',
        icon: 'NC', recordCount: 18,
        columns: [
            { key: 'ma_ncc', label: 'Mã NCC', type: 'primary' },
            { key: 'ten_ncc', label: 'Tên NCC', type: 'text' },
            { key: 'nguoi_lh', label: 'Người Liên Hệ', type: 'text' },
            { key: 'sdt', label: 'SĐT', type: 'phone' },
            { key: 'sp_cung_cap', label: 'Sản Phẩm Cung Cấp', type: 'text' },
            { key: 'dieu_khoan', label: 'Điều Khoản TT', type: 'text' },
            { key: 'tong_mua', label: 'Tổng Mua Hàng', type: 'rollup', format: 'currency' },
            { key: 'tong_tra', label: 'Tổng Đã Trả', type: 'rollup', format: 'currency' },
            { key: 'cong_no', label: 'Công Nợ NCC', type: 'formula', format: 'currency' },
        ],
        rows: [
            { ma_ncc: 'HTD', ten_ncc: 'Công Ty TNHH Hoàng Trung Đạt', nguoi_lh: 'Anh Trung', sdt: '0281234567', sp_cung_cap: 'Chỉ may, Dây thun', dieu_khoan: 'Công nợ 30 ngày', tong_mua: 320000000, tong_tra: 280000000, cong_no: 40000000 },
            { ma_ncc: 'FUM', ten_ncc: 'Fumei Trading Co., Ltd', nguoi_lh: 'Mr. Chen', sdt: '0282345678', sp_cung_cap: 'Khóa kéo, Đầu kéo', dieu_khoan: 'Nhận hàng TT', tong_mua: 185000000, tong_tra: 185000000, cong_no: 0 },
            { ma_ncc: 'KHP', ten_ncc: 'Công Ty TNHH Khánh Phát', nguoi_lh: 'Chị Ngọc', sdt: '0283456789', sp_cung_cap: 'Cúc nút, Ngũ kim', dieu_khoan: 'Công nợ 15 ngày', tong_mua: 95000000, tong_tra: 80000000, cong_no: 15000000 },
            { ma_ncc: 'TTD', ten_ncc: 'Công Ty TNHH Thành Tín Đạt', nguoi_lh: 'Anh Đức', sdt: '0284567890', sp_cung_cap: 'Dây viền, Băng lông', dieu_khoan: 'Công nợ 30 ngày', tong_mua: 142000000, tong_tra: 120000000, cong_no: 22000000 },
        ]
    },
    '3.1': {
        id: '3.1', name: '3.1 Đơn Hàng Bán', module: 'sales', moduleLabel: 'Bán Hàng',
        icon: 'ĐH', recordCount: 184, hasKanban: true,
        columns: [
            { key: 'ma_dh', label: 'Mã Đơn Hàng', type: 'primary' },
            { key: 'khach_hang', label: '↔ Khách Hàng', type: 'duplex' },
            { key: 'po', label: 'PO Khách Hàng', type: 'text' },
            { key: 'ngay_tao', label: 'Ngày Tạo', type: 'date' },
            { key: 'ngay_giao', label: 'Ngày Giao TT', type: 'date' },
            { key: 'trang_thai', label: 'Trạng Thái', type: 'select' },
            { key: 'tong_tien', label: 'Tổng Tiền Hàng', type: 'rollup', format: 'currency' },
            { key: 'tong_ln', label: 'Tổng Lợi Nhuận', type: 'rollup', format: 'currency' },
            { key: 'da_coc', label: 'Đã Cọc', type: 'number', format: 'currency' },
            { key: 'ghi_chu', label: 'Ghi Chú', type: 'text' },
        ],
        rows: [
            { ma_dh: 'DH-2603-001', khach_hang: 'Trường Thành (TTD)', po: 'PO-TT-2603-A', ngay_tao: '01/03/2026', ngay_giao: '15/03/2026', trang_thai: 'Đang giao', tong_tien: 85000000, tong_ln: 28500000, da_coc: 30000000, ghi_chu: 'Giao 2 đợt' },
            { ma_dh: 'DH-2603-002', khach_hang: 'RDS Việt Nam (RDS)', po: 'PO-RDS-0312', ngay_tao: '05/03/2026', ngay_giao: '', trang_thai: 'Chờ xử lý', tong_tien: 42000000, tong_ln: 15200000, da_coc: 0, ghi_chu: 'Chờ xác nhận số lượng' },
            { ma_dh: 'DH-2603-003', khach_hang: 'GOS May Mặc (GOS)', po: 'PO-GOS-Q1', ngay_tao: '10/03/2026', ngay_giao: '20/03/2026', trang_thai: 'Đang giao', tong_tien: 68000000, tong_ln: 22000000, da_coc: 20000000, ghi_chu: '' },
            { ma_dh: 'DH-2602-005', khach_hang: 'Trường Thành (TTD)', po: 'PO-TT-2602-B', ngay_tao: '12/02/2026', ngay_giao: '25/02/2026', trang_thai: 'Hoàn thành', tong_tien: 120000000, tong_ln: 42000000, da_coc: 120000000, ghi_chu: 'Đã thanh toán đủ' },
            { ma_dh: 'DH-2603-004', khach_hang: 'TMC (TMC)', po: 'PO-TMC-0315', ngay_tao: '15/03/2026', ngay_giao: '', trang_thai: 'Chờ xử lý', tong_tien: 95000000, tong_ln: 31500000, da_coc: 0, ghi_chu: 'Đơn lớn — ưu tiên' },
        ]
    },
    '3.2': {
        id: '3.2', name: '3.2 Chi Tiết Đơn Hàng', module: 'sales', moduleLabel: 'Bán Hàng',
        icon: 'CT', recordCount: 380,
        columns: [
            { key: 'ma_dong', label: 'Mã Dòng', type: 'primary' },
            { key: 'don_hang', label: '↔ Đơn Hàng', type: 'duplex' },
            { key: 'san_pham', label: '↔ Sản Phẩm', type: 'duplex' },
            { key: 'ten_sp', label: 'Tên SP', type: 'lookup' },
            { key: 'dvt', label: 'ĐVT', type: 'lookup' },
            { key: 'sl_ban', label: 'SL Bán', type: 'number' },
            { key: 'don_gia_ban', label: 'Đơn Giá Bán', type: 'number', format: 'currency' },
            { key: 'don_gia_nhap', label: 'Giá Nhập', type: 'lookup', format: 'currency' },
            { key: 'thanh_tien', label: 'Thành Tiền', type: 'formula', format: 'currency' },
            { key: 'loi_nhuan', label: 'Lợi Nhuận Dòng', type: 'formula', format: 'currency' },
        ],
        rows: [
            { ma_dong: 'DH-2603-001-01', don_hang: 'DH-2603-001', san_pham: 'HT5020-02', ten_sp: 'Chỉ may Polyester 40/2', dvt: 'Cuộn', sl_ban: 500, don_gia_ban: 58000, don_gia_nhap: 45000, thanh_tien: 29000000, loi_nhuan: 6500000 },
            { ma_dong: 'DH-2603-001-02', don_hang: 'DH-2603-001', san_pham: 'HD6011-17', ten_sp: 'Dây kéo nhựa #5', dvt: 'Mét', sl_ban: 2000, don_gia_ban: 16500, don_gia_nhap: 12000, thanh_tien: 33000000, loi_nhuan: 9000000 },
            { ma_dong: 'DH-2603-001-03', don_hang: 'DH-2603-001', san_pham: 'BK3044-05', ten_sp: 'Khóa kéo kim loại #3', dvt: 'Cái', sl_ban: 3000, don_gia_ban: 4500, don_gia_nhap: 3200, thanh_tien: 13500000, loi_nhuan: 3900000 },
            { ma_dong: 'DH-2603-002-01', don_hang: 'DH-2603-002', san_pham: 'W8119-01', ten_sp: 'Dây thun 3cm', dvt: 'Mét', sl_ban: 1500, don_gia_ban: 12000, don_gia_nhap: 8500, thanh_tien: 18000000, loi_nhuan: 5250000 },
            { ma_dong: 'DH-2603-002-02', don_hang: 'DH-2603-002', san_pham: 'MT1020-03', ten_sp: 'Mút dây 2mm', dvt: 'Mét', sl_ban: 2000, don_gia_ban: 8500, don_gia_nhap: 6000, thanh_tien: 17000000, loi_nhuan: 5000000 },
            { ma_dong: 'DH-2603-003-01', don_hang: 'DH-2603-003', san_pham: 'BL4015-12', ten_sp: 'Băng lông gai 2.5cm', dvt: 'Mét', sl_ban: 3000, don_gia_ban: 13000, don_gia_nhap: 9000, thanh_tien: 39000000, loi_nhuan: 12000000 },
        ]
    },
    '4.1': {
        id: '4.1', name: '4.1 Phiếu Nhập Kho', module: 'procurement', moduleLabel: 'Mua Hàng / Kho',
        icon: 'NK', recordCount: 1484,
        columns: [
            { key: 'ma_phieu', label: 'Mã Phiếu Nhập', type: 'primary' },
            { key: 'ngay_nhap', label: 'Ngày Nhập', type: 'date' },
            { key: 'ncc', label: '↔ NCC', type: 'duplex' },
            { key: 'san_pham', label: '↔ Sản Phẩm', type: 'duplex' },
            { key: 'ten_sp', label: 'Tên SP', type: 'lookup' },
            { key: 'sl_nhap', label: 'SL Nhập', type: 'number' },
            { key: 'don_gia', label: 'Đơn Giá Nhập', type: 'number', format: 'currency' },
            { key: 'thue', label: 'Thuế', type: 'select' },
            { key: 'tong_tien', label: 'Tổng Tiền Nhập', type: 'formula', format: 'currency' },
            { key: 'trang_thai', label: 'Trạng Thái', type: 'select' },
        ],
        rows: [
            { ma_phieu: 'NK-2603-001', ngay_nhap: '02/03/2026', ncc: 'HTD', san_pham: 'HT5020-02', ten_sp: 'Chỉ may Polyester 40/2', sl_nhap: 800, don_gia: 45000, thue: '10%', tong_tien: 39600000, trang_thai: 'Đã nhận hàng' },
            { ma_phieu: 'NK-2603-002', ngay_nhap: '05/03/2026', ncc: 'FUM', san_pham: 'HD6011-17', ten_sp: 'Dây kéo nhựa #5', sl_nhap: 3000, don_gia: 12000, thue: '8%', tong_tien: 38880000, trang_thai: 'Đã nhận hàng' },
            { ma_phieu: 'NK-2603-003', ngay_nhap: '08/03/2026', ncc: 'KHP', san_pham: 'BK3044-05', ten_sp: 'Khóa kéo kim loại #3', sl_nhap: 5000, don_gia: 3200, thue: '10%', tong_tien: 17600000, trang_thai: 'Đã nhận hàng' },
            { ma_phieu: 'NK-2603-004', ngay_nhap: '12/03/2026', ncc: 'TTD', san_pham: 'VN2050-08', ten_sp: 'Dây viền cotton', sl_nhap: 1500, don_gia: 5500, thue: '10%', tong_tien: 9075000, trang_thai: 'Chờ' },
        ]
    },
    '4.2': {
        id: '4.2', name: '4.2 Tồn Kho', module: 'procurement', moduleLabel: 'Mua Hàng / Kho',
        icon: 'TK', recordCount: 229,
        columns: [
            { key: 'id_tk', label: 'ID', type: 'primary' },
            { key: 'san_pham', label: '↔ Sản Phẩm', type: 'duplex' },
            { key: 'ten_sp', label: 'Tên SP', type: 'lookup' },
            { key: 'danh_muc', label: 'Danh Mục', type: 'lookup' },
            { key: 'dvt', label: 'ĐVT', type: 'lookup' },
            { key: 'dau_ky', label: 'Đầu Kỳ', type: 'number' },
            { key: 'nhap_thang', label: 'Nhập Trong Tháng', type: 'lookup' },
            { key: 'xuat_thang', label: 'Xuất Bán Trong Tháng', type: 'lookup' },
            { key: 'cuoi_ky', label: 'Cuối Kỳ', type: 'formula' },
            { key: 'gia_tri_ton', label: 'Giá Trị Tồn', type: 'formula', format: 'currency' },
            { key: 'canh_bao', label: 'Cảnh Báo', type: 'warning' },
        ],
        rows: [
            { id_tk: '2026-3-HT5020-02', san_pham: 'HT5020-02', ten_sp: 'Chỉ may Polyester 40/2', danh_muc: 'Ngũ kim', dvt: 'Cuộn', dau_ky: 100, nhap_thang: 800, xuat_thang: 500, cuoi_ky: 400, gia_tri_ton: 18000000, canh_bao: 'Đủ tồn kho' },
            { id_tk: '2026-3-HD6011-17', san_pham: 'HD6011-17', ten_sp: 'Dây kéo nhựa #5', danh_muc: 'Dây kéo/đầu kéo', dvt: 'Mét', dau_ky: 500, nhap_thang: 3000, xuat_thang: 2000, cuoi_ky: 1500, gia_tri_ton: 18000000, canh_bao: 'Đủ tồn kho' },
            { id_tk: '2026-3-W8119-01', san_pham: 'W8119-01', ten_sp: 'Dây thun 3cm', danh_muc: 'Dây thun', dvt: 'Mét', dau_ky: 200, nhap_thang: 0, xuat_thang: 1500, cuoi_ky: -1300, gia_tri_ton: -11050000, canh_bao: 'Hết hàng' },
            { id_tk: '2026-3-BK3044-05', san_pham: 'BK3044-05', ten_sp: 'Khóa kéo kim loại #3', danh_muc: 'Ngũ kim', dvt: 'Cái', dau_ky: 2000, nhap_thang: 5000, xuat_thang: 3000, cuoi_ky: 4000, gia_tri_ton: 12800000, canh_bao: 'Đủ tồn kho' },
            { id_tk: '2026-3-VN2050-08', san_pham: 'VN2050-08', ten_sp: 'Dây viền cotton', danh_muc: 'Dây viền', dvt: 'Mét', dau_ky: 50, nhap_thang: 0, xuat_thang: 0, cuoi_ky: 50, gia_tri_ton: 275000, canh_bao: 'Lưu ý' },
        ]
    },
    '6.1': {
        id: '6.1', name: '6.1 Giao Dịch Ngân Hàng', module: 'finance', moduleLabel: 'Tài Chính',
        icon: 'GD', recordCount: 400,
        columns: [
            { key: 'ma_ref', label: 'Mã Tham Chiếu', type: 'primary' },
            { key: 'ngay', label: 'Ngày', type: 'date' },
            { key: 'khach_hang', label: '↔ Khách Hàng', type: 'duplex' },
            { key: 'don_hang', label: '↔ Đơn Hàng', type: 'duplex' },
            { key: 'noi_dung', label: 'Nội Dung', type: 'text' },
            { key: 'so_tien', label: 'Số Tiền', type: 'number', format: 'currency' },
            { key: 'pt_tt', label: 'PT Thanh Toán', type: 'select' },
            { key: 'ghi_chu', label: 'Ghi Chú', type: 'text' },
        ],
        rows: [
            { ma_ref: 'GD-2603-001', ngay: '03/03/2026', khach_hang: 'Trường Thành (TTD)', don_hang: 'DH-2603-001', noi_dung: 'TT đợt 1 - PO-TT-2603-A', so_tien: 30000000, pt_tt: 'CK Công ty', ghi_chu: '' },
            { ma_ref: 'GD-2603-002', ngay: '10/03/2026', khach_hang: 'GOS May Mặc (GOS)', don_hang: 'DH-2603-003', noi_dung: 'Cọc đơn hàng PO-GOS-Q1', so_tien: 20000000, pt_tt: 'CK Công ty', ghi_chu: '' },
            { ma_ref: 'GD-2603-003', ngay: '15/03/2026', khach_hang: 'TMC (TMC)', don_hang: '', noi_dung: 'TT công nợ tháng 2', so_tien: 85000000, pt_tt: 'CK Công ty', ghi_chu: 'Xác nhận qua Zalo' },
        ]
    },
    '6.2': {
        id: '6.2', name: '6.2 Phiếu Chi', module: 'finance', moduleLabel: 'Tài Chính',
        icon: 'PC', recordCount: 1933,
        columns: [
            { key: 'ma_pc', label: 'Mã Phiếu Chi', type: 'primary' },
            { key: 'ngay', label: 'Ngày', type: 'date' },
            { key: 'hang_muc', label: 'Hạng Mục', type: 'select' },
            { key: 'chi_tiet', label: 'Chi Tiết', type: 'text' },
            { key: 'so_tien', label: 'Số Tiền', type: 'number', format: 'currency' },
            { key: 'pt_tt', label: 'PT Thanh Toán', type: 'select' },
            { key: 'ncc', label: '↔ NCC', type: 'duplex' },
            { key: 'ghi_chu', label: 'Ghi Chú', type: 'text' },
        ],
        rows: [
            { ma_pc: 'PC-2603-001', ngay: '01/03/2026', hang_muc: 'Thuê kho/xưởng/nhà', chi_tiet: 'Tiền thuê kho tháng 3', so_tien: 15000000, pt_tt: 'CK Công ty', ncc: '', ghi_chu: '' },
            { ma_pc: 'PC-2603-002', ngay: '03/03/2026', hang_muc: 'Mua hàng / Tiền hàng', chi_tiet: 'TT tiền hàng HTD - chỉ may', so_tien: 39600000, pt_tt: 'CK Công ty', ncc: 'HTD', ghi_chu: 'NK-2603-001' },
            { ma_pc: 'PC-2603-003', ngay: '05/03/2026', hang_muc: 'Vận chuyển', chi_tiet: 'VC hàng từ cảng Cát Lái', so_tien: 3500000, pt_tt: 'Tiền mặt Cty', ncc: '', ghi_chu: '' },
            { ma_pc: 'PC-2603-004', ngay: '10/03/2026', hang_muc: 'Tiền lương', chi_tiet: 'Lương NV kho T3/2026', so_tien: 25000000, pt_tt: 'CK Công ty', ncc: '', ghi_chu: '4 nhân viên' },
            { ma_pc: 'PC-2603-005', ngay: '12/03/2026', hang_muc: 'Xăng dầu', chi_tiet: 'Đổ xăng xe tải giao hàng', so_tien: 2800000, pt_tt: 'Tiền mặt Cty', ncc: '', ghi_chu: '' },
        ]
    }
};

// ---- TAG COLORS ----
const TAG_COLORS = {
    'VIP': 'tag-red', 'Sỉ': 'tag-blue', 'Lẻ': 'tag-green', 'Mới': 'tag-purple',
    'Ngũ kim': 'tag-blue', 'Dây kéo/đầu kéo': 'tag-orange', 'Dây thun': 'tag-green',
    'Dây viền': 'tag-cyan', 'Mút dây': 'tag-yellow', 'Băng lông/gai': 'tag-purple',
    'Vải': 'tag-red', 'Khác': 'tag-gray',
    'Trắng': 'tag-gray', 'Đen': 'tag-gray', 'Bạc': 'tag-gray', 'Đỏ': 'tag-red', 'Nâu': 'tag-orange',
    'Cuộn': 'tag-cyan', 'Mét': 'tag-green', 'Cái': 'tag-blue', 'Kg': 'tag-orange', 'Bộ': 'tag-purple',
    'Chờ xử lý': 'tag-yellow', 'Đang giao': 'tag-blue', 'Hoàn thành': 'tag-green',
    '8%': 'tag-green', '10%': 'tag-blue', '0%': 'tag-gray',
    'Đã nhận hàng': 'tag-green', 'Chờ': 'tag-yellow',
    'CK Công ty': 'tag-blue', 'Tiền mặt Cty': 'tag-orange', 'CK Cá nhân': 'tag-purple', 'Tiền mặt CN': 'tag-gray',
    'Thuê kho/xưởng/nhà': 'tag-purple', 'Mua hàng / Tiền hàng': 'tag-blue', 'Vận chuyển': 'tag-orange',
    'Tiền lương': 'tag-red', 'Xăng dầu': 'tag-yellow', 'Điện': 'tag-cyan', 'Thuế': 'tag-gray',
    'Đủ tồn kho': 'ok', 'Hết hàng': 'danger', 'Cần đặt gấp': 'critical', 'Sắp hết': 'critical', 'Lưu ý': 'warn',
};

// ---- STATE ----
let activeTable = '1.1';
let activeView = 'grid';

// ---- DOM ----
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
    renderSidebar();
    switchTable('1.1');
    bindEvents();
});

// ---- SIDEBAR ----
function renderSidebar() {
    const nav = $('#tableNav');
    let html = '';
    let currentModule = '';
    const moduleNames = { master: 'Module 1 — Master Data', sales: 'Module 3 — Bán Hàng', procurement: 'Module 4 — Mua Hàng / Kho', finance: 'Module 6 — Tài Chính' };

    Object.values(TABLES).forEach(t => {
        if (t.module !== currentModule) {
            currentModule = t.module;
            html += `<div class="module-label">${moduleNames[t.module]}</div>`;
        }
        html += `
            <div class="table-item module-${t.module} ${t.id === activeTable ? 'active' : ''}" data-table="${t.id}">
                <span class="table-icon">${t.icon}</span>
                <span class="table-name">${t.name.replace(/^\d+\.\d+\s/, '')}</span>
                <span class="table-count">${t.recordCount}</span>
            </div>`;
    });
    nav.innerHTML = html;
}

// ---- SWITCH TABLE ----
function switchTable(tableId) {
    activeTable = tableId;
    const t = TABLES[tableId];
    $('#tableTitle').textContent = t.name;
    $('#recordCount').textContent = `${t.recordCount} records`;

    // Update sidebar active
    $$('.table-item').forEach(el => el.classList.toggle('active', el.dataset.table === tableId));

    // Kanban toggle visibility
    if (t.hasKanban) {
        $('#viewSwitcher').classList.remove('hidden');
    } else {
        $('#viewSwitcher').classList.add('hidden');
        activeView = 'grid';
    }

    renderView();
}

// ---- RENDER VIEW ----
function renderView() {
    if (activeView === 'grid') {
        $('#gridContainer').classList.remove('hidden');
        $('#kanbanContainer').classList.add('hidden');
        renderGrid();
    } else {
        $('#gridContainer').classList.add('hidden');
        $('#kanbanContainer').classList.remove('hidden');
        renderKanban();
    }
    updateViewButtons();
    $('#statusLeft').textContent = `Đang xem: ${activeView === 'grid' ? 'Grid' : 'Kanban'} view`;
}

// ---- RENDER GRID ----
function renderGrid() {
    const t = TABLES[activeTable];

    // Head
    let headHtml = '<tr><th class="row-num">#</th>';
    t.columns.forEach(col => {
        const typeLabel = col.type === 'duplex' ? 'Link' : col.type === 'lookup' ? 'Lookup' : col.type === 'formula' ? 'Formula' : col.type === 'rollup' ? 'Rollup' : col.type === 'select' ? 'Select' : col.type === 'primary' ? 'Primary' : '';
        headHtml += `<th>${col.label}${typeLabel ? `<span class="col-type">${typeLabel}</span>` : ''}</th>`;
    });
    headHtml += '</tr>';
    $('#gridHead').innerHTML = headHtml;

    // Body
    let bodyHtml = '';
    t.rows.forEach((row, i) => {
        bodyHtml += `<tr data-row="${i}"><td class="row-num">${i + 1}</td>`;
        t.columns.forEach(col => {
            bodyHtml += `<td>${renderCell(row[col.key], col)}</td>`;
        });
        bodyHtml += '</tr>';
    });
    // Add row placeholder
    bodyHtml += `<tr class="add-row"><td colspan="${t.columns.length + 1}"><span class="add-row">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Thêm record mới...</span></td></tr>`;

    $('#gridBody').innerHTML = bodyHtml;
}

// ---- RENDER CELL ----
function renderCell(value, col) {
    if (value === undefined || value === null || value === '') return '<span style="color:#C4C9D1">—</span>';

    switch (col.type) {
        case 'primary':
            return `<span class="field-primary">${value}</span>`;
        case 'duplex':
            if (!value) return '—';
            return value.split(', ').map(v => `<span class="link-chip"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>${v}</span>`).join(' ');
        case 'select':
            const tagClass = TAG_COLORS[value] || 'tag-gray';
            return `<span class="tag ${tagClass}">${value}</span>`;
        case 'formula':
            if (col.tag) {
                const tagClass = TAG_COLORS[value] || 'tag-gray';
                return `<span class="tag ${tagClass}">${value}</span>`;
            }
            if (col.format === 'currency') return `<span class="field-formula field-currency">${formatCurrency(value)}</span>`;
            return `<span class="field-formula">${value}</span>`;
        case 'rollup':
            if (col.format === 'currency') return `<span class="field-rollup field-currency">${formatCurrency(value)}</span>`;
            return `<span class="field-rollup">${value}</span>`;
        case 'number':
            if (col.format === 'currency') return `<span class="field-currency">${formatCurrency(value)}</span>`;
            return `<span class="field-number">${value.toLocaleString('vi-VN')}</span>`;
        case 'date':
            return `<span class="field-date">${value}</span>`;
        case 'phone':
            return `<span class="field-phone">${value}</span>`;
        case 'lookup':
            if (col.format === 'currency') return `<span class="field-currency" style="color:#8F959E;font-style:italic">${formatCurrency(value)}</span>`;
            return `<span style="color:#8F959E;font-style:italic">${value}</span>`;
        case 'warning':
            const warnClass = TAG_COLORS[value] || 'ok';
            return `<span class="warning-badge warning-${warnClass}">${value}</span>`;
        default:
            return value;
    }
}

// ---- FORMAT CURRENCY ----
function formatCurrency(n) {
    if (typeof n !== 'number') return n;
    const isNeg = n < 0;
    const formatted = Math.abs(n).toLocaleString('vi-VN') + ' ₫';
    if (isNeg) return `<span class="negative">-${formatted}</span>`;
    return formatted;
}

// ---- RENDER KANBAN ----
function renderKanban() {
    const t = TABLES[activeTable];
    if (!t.hasKanban) return;

    const statuses = [
        { key: 'Chờ xử lý', label: 'Chờ xử lý', cssClass: 'status-pending' },
        { key: 'Đang giao', label: 'Đang giao', cssClass: 'status-progress' },
        { key: 'Hoàn thành', label: 'Hoàn thành', cssClass: 'status-done' },
    ];

    let html = '';
    statuses.forEach(s => {
        const cards = t.rows.filter(r => r.trang_thai === s.key);
        html += `<div class="kanban-column">
            <div class="kanban-header ${s.cssClass}">
                <span>${s.label}</span>
                <span class="kanban-count">${cards.length}</span>
            </div>
            <div class="kanban-body">`;
        cards.forEach((r, i) => {
            html += `<div class="kanban-card" data-row="${t.rows.indexOf(r)}">
                <div class="kanban-card-title">${r.ma_dh}</div>
                <div class="kanban-card-meta">
                    <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> ${r.khach_hang}</span>
                    <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> ${r.ngay_tao}</span>
                    <span class="kanban-amount">${formatCurrency(r.tong_tien)}</span>
                </div>
            </div>`;
        });
        html += `</div></div>`;
    });

    $('#kanbanContainer').innerHTML = html;
}

// ---- VIEW BUTTONS ----
function updateViewButtons() {
    $$('.view-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.view === activeView));
}

// ---- DETAIL PANEL ----
function openDetail(rowIndex) {
    const t = TABLES[activeTable];
    const row = t.rows[rowIndex];
    if (!row) return;

    // Title = first column value
    const primaryCol = t.columns[0];
    $('#detailTitle').textContent = row[primaryCol.key] || 'Record';

    let html = '';

    // Main fields section
    html += `<div class="detail-section"><div class="detail-section-title">Thông tin chính</div>`;
    t.columns.forEach(col => {
        const typeBadge = col.type === 'duplex' ? 'Link' : col.type === 'formula' ? 'fx' : col.type === 'rollup' ? 'Σ' : col.type === 'lookup' ? '↗' : '';
        html += `<div class="detail-field">
            <div class="detail-label">${col.label} ${typeBadge ? `<span class="type-badge">${typeBadge}</span>` : ''}</div>
            <div class="detail-value">${renderCell(row[col.key], col)}</div>
        </div>`;
    });
    html += `</div>`;

    // Relationships section
    const linkCols = t.columns.filter(c => c.type === 'duplex');
    if (linkCols.length > 0) {
        html += `<div class="detail-section"><div class="detail-section-title">Liên kết (DuplexLink)</div>`;
        linkCols.forEach(col => {
            const val = row[col.key];
            if (val) {
                html += `<div class="detail-field">
                    <div class="detail-label">${col.label}</div>
                    <div class="detail-value">${val.split(', ').map(v => `<span class="link-chip"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>${v}</span>`).join(' ')}</div>
                </div>`;
            }
        });
        html += `</div>`;
    }

    $('#detailBody').innerHTML = html;
    $('#detailPanel').classList.remove('hidden');
    $('#detailOverlay').classList.remove('hidden');
}

function closeDetail() {
    $('#detailPanel').classList.add('hidden');
    $('#detailOverlay').classList.add('hidden');
}

// ---- TOAST ----
function showToast(msg) {
    const old = document.querySelector('.toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
}

// ---- EVENTS ----
function bindEvents() {
    // Sidebar table click
    $('#tableNav').addEventListener('click', e => {
        const item = e.target.closest('.table-item');
        if (item) switchTable(item.dataset.table);
    });

    // View switcher
    $('#viewSwitcher').addEventListener('click', e => {
        const btn = e.target.closest('.view-btn');
        if (btn) {
            activeView = btn.dataset.view;
            renderView();
        }
    });

    // Row click → detail
    $('#gridBody').addEventListener('click', e => {
        const tr = e.target.closest('tr[data-row]');
        if (tr) openDetail(parseInt(tr.dataset.row));
    });

    // Kanban card click → detail
    $('#kanbanContainer').addEventListener('click', e => {
        const card = e.target.closest('.kanban-card');
        if (card) openDetail(parseInt(card.dataset.row));
    });

    // Close detail
    $('#detailClose').addEventListener('click', closeDetail);
    $('#detailOverlay').addEventListener('click', closeDetail);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDetail(); });

    // Sidebar toggle
    $('#sidebarToggle').addEventListener('click', () => {
        $('#sidebar').classList.toggle('collapsed');
    });

    // Toolbar buttons — demo toasts
    ['filterBtn', 'sortBtn', 'groupBtn', 'hideBtn'].forEach(id => {
        $(`#${id}`).addEventListener('click', () => showToast('✨ Tính năng demo — chỉ minh họa UI'));
    });
    $('#addRecordBtn').addEventListener('click', () => showToast('➕ Thêm record mới — tính năng demo'));

    // Search tables
    $('#tableSearch').addEventListener('input', e => {
        const q = e.target.value.toLowerCase();
        $$('.table-item').forEach(el => {
            el.style.display = el.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
    });
}
