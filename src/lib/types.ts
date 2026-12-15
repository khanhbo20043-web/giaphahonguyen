/** Kiểu dữ liệu dùng chung cho toàn bộ trang gia phả. */

export type Gender = "male" | "female";
export type ChartId = "chi-truong" | "cac-doi-tren";
/** Nguồn của bản ghi: vẽ trong sơ đồ gia phả, hay bổ sung từ danh sách con cháu. */
export type Source = "so-do" | "danh-sach";

export interface BirthInfo {
  /** Dương lịch: "dd/mm/yyyy" hoặc chỉ "yyyy" */
  solar?: string;
  /** Âm lịch: "dd/mm/yyyy" */
  lunar?: string;
}

export interface DeathInfo {
  /** Năm mất (dương lịch) */
  year?: number;
  /** Ngày mất dương lịch "dd/mm/yyyy", nếu biết đủ ngày */
  solar?: string;
  /** Ngày mất âm lịch "dd/mm/yyyy" */
  lunar?: string;
  /** Ngày giỗ theo âm lịch, dạng "ngày-tháng", ví dụ "12-3" */
  lunarDate?: string;
  /** Nơi an táng */
  burial?: string;
}

export interface Spouse {
  name: string;
  birth?: BirthInfo;
  residence?: string;
  hometown?: string;
  source?: Source;
}

export interface Person {
  id: string;
  /** Họ tên đầy đủ, nếu biết */
  name?: string;
  /** Tên gọi trong sơ đồ (thường chỉ là tên, ví dụ "Lâm") */
  callName?: string;
  gender: Gender;
  /** id của cha (hoặc mẹ, nếu sơ đồ nối qua mẹ) */
  parentId?: string;
  chart: ChartId;
  birth?: BirthInfo;
  death?: DeathInfo;
  /** Ghi chú tình trạng trong sơ đồ: "Mất sớm", "Liệt sĩ"... */
  status?: string;
  alias?: string;
  residence?: string;
  hometown?: string;
  spouses?: Spouse[];
  notes?: string[];
  source: Source;
  /** Đường dẫn ảnh chân dung (tùy chọn), ví dụ "/anh/nguoi/p12.jpg" trong thư mục public/ */
  photo?: string;
}

export interface ClanInfo {
  surname: string;
  title: string;
  place: { short: string[]; full: string };
  branchLabel: string;
  charts: Record<
    ChartId,
    {
      label: string;
      rootNote: string;
    }
  >;
  intro: string[];
  motto: string;
  /** Thông tin trang Liên hệ; để trống thì trang ghi "Đang cập nhật" */
  contact?: {
    /** Email nhận tin nhắn từ ô "Gửi lời nhắn" (không hiện ra trên trang) */
    formEmail?: string;
    email?: string;
    phone?: string;
    address?: string;
  };
  /** Ảnh lớn ở trang chủ (tùy chọn), ví dụ "/anh/nha-tho-ho.jpg" trong thư mục public/ */
  heroImage?: string;
  /** Chỗ đặt ảnh trong khung trên máy tính (ảnh luôn hiện trọn): "ngang dọc", mặc định "50% 50%" là chính giữa */
  heroImagePosition?: string;
  /** Độ sáng ảnh, tính theo %: 100 = giữ nguyên, nhỏ hơn = tối hơn, lớn hơn = sáng hơn */
  heroImageBrightness?: number;
  privacy: {
    /** "full": hiện đủ ngày sinh; "year": chỉ hiện năm sinh của người chưa có thông tin mất */
    birthDateForLiving: "full" | "year";
    /** false: chặn Google và các công cụ tìm kiếm lập chỉ mục trang */
    allowSearchEngines: boolean;
  };
  defaultCollapseFromGeneration: number;
}

/** Dữ liệu tối giản cho một ô trên phả đồ (gửi xuống trình duyệt). */
export interface TreeNode {
  id: string;
  parentId?: string;
  chart: ChartId;
  /** Đời thứ mấy trong dòng họ (đã cộng đời của cụ đứng đầu sơ đồ) */
  gen: number;
  /** Bậc trong sơ đồ, cụ đứng đầu = 1 (dùng để thu gọn cây) */
  depth: number;
  label: string;
  spouseLine?: string;
  sub?: string;
  female: boolean;
  descendants: number;
  photo?: string;
  /** "1904 – 1983", "1950", hoặc trống */
  years?: string;
  /** Vợ/chồng, tên đầy đủ để hiện trong phả đồ dạng danh sách */
  spouses: { name: string; years?: string }[];
  /** Chuỗi đã bỏ dấu để tìm kiếm */
  search: string;
}

/** Một dòng trong bảng phả ký. */
export interface LedgerRow {
  id: string;
  chart: ChartId;
  gen: number;
  label: string;
  spouses: string;
  birth: string;
  parentId?: string;
  parentLabel?: string;
  residence: string;
  tags: string[];
  /** id tổ tiên dùng để lọc theo nhánh */
  branchId?: string;
  search: string;
}

export interface GioEntry {
  personId: string;
  who: string;
  lunarDate: string;
}
