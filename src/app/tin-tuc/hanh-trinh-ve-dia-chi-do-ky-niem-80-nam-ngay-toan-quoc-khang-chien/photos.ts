import { hanhTrinh } from "@/data/ve-dia-chi-do";

const folder = "/images/ve-dia-chi-do-2026";

export const photos = [
  {
    src: hanhTrinh.image,
    height: 1440,
    alt: "Học sinh đeo khăn quàng đỏ cùng đoàn viên, cán bộ, chiến sĩ trước nhà bia Tổ quốc ghi công",
    caption:
      "Đoàn tham gia hành trình “Về địa chỉ đỏ” tại xã Vĩnh Thực, kỷ niệm 80 năm Ngày Toàn quốc kháng chiến.",
  },
  {
    src: `${folder}/02-doan-dang-huong.jpg`,
    height: 1440,
    alt: "Đoàn đứng thành hàng, tay cầm hương trong sân nhà bia",
    caption:
      "Các em học sinh cùng đoàn viên, cán bộ, chiến sĩ hướng về bia ghi danh các anh hùng liệt sĩ.",
  },
  {
    src: `${folder}/03-doan-vien-thap-huong.jpg`,
    height: 1440,
    alt: "Nữ đoàn viên áo xanh dâng hương, phía sau là các em học sinh",
    caption: "Đoàn viên và học sinh lần lượt lên dâng hương.",
  },
  {
    src: `${folder}/04-hoc-sinh-truoc-bia-ghi-danh.jpg`,
    height: 1440,
    alt: "Một học sinh đứng trước những dòng tên trên tấm bia đá",
    caption: "Một phút lặng trước những dòng tên trên bia đá.",
  },
  {
    src: `${folder}/05-doi-vien-dang-huong.jpg`,
    height: 1440,
    alt: "Hai đội viên cắm hương vào bát hương trước bia ghi danh",
    caption:
      "Các đội viên kính cẩn thắp hương tưởng nhớ những người đã hy sinh vì Tổ quốc.",
  },
  {
    src: `${folder}/06-cham-soc-bon-cay.jpg`,
    height: 1080,
    alt: "Học sinh nhổ cỏ trong bồn cây sát bậc tam cấp, phía trước là băng rôn của hành trình",
    caption:
      "Bên bậc tam cấp dẫn lên nhà bia, các em chia nhau chăm sóc từng khóm cây.",
  },
  {
    src: `${folder}/07-quet-don-bac-them.jpg`,
    height: 1440,
    alt: "Hai chiến sĩ dùng chổi quét các bậc thềm nhà bia",
    caption: "Các chiến sĩ quét dọn lối lên nhà bia.",
  },
  {
    src: `${folder}/08-lau-bia-ghi-danh.jpg`,
    height: 1440,
    alt: "Các thành viên trong đoàn lau mặt bia và sắp xếp lễ vật trên bàn thờ",
    caption: "Đoàn lau sạch mặt bia và chuẩn bị lễ vật dâng hương.",
  },
  {
    src: `${folder}/09-thu-gom-co.jpg`,
    height: 1080,
    alt: "Học sinh cùng bỏ cỏ vừa nhổ vào túi ở mép bồn cây",
    caption: "Cỏ dại được gom vào túi ngay tại bồn cây.",
  },
  {
    src: `${folder}/10-nhat-co-quanh-khom-hoa.jpg`,
    height: 1080,
    alt: "Các em đeo khăn quàng đỏ ngồi thành hàng dọc theo bồn hoa",
    caption: "Mỗi bạn chăm chút một khoảng nhỏ quanh gốc hoa.",
  },
  {
    src: `${folder}/11-tham-hoi-gia-dinh.jpg`,
    height: 1440,
    alt: "Học sinh và các thành viên trong đoàn ngồi trò chuyện với một người cao tuổi",
    caption:
      "Các em cùng đoàn đến tận nhà thăm hỏi, trò chuyện với người cao tuổi trong xã.",
  },
  {
    src: `${folder}/12-hoc-sinh-trao-qua.jpg`,
    height: 1080,
    alt: "Học sinh cùng đoàn viên và cán bộ trao túi quà đỏ cho gia đình",
    caption:
      "Học sinh Trường TH & THCS Vĩnh Thực cùng các thành viên trong đoàn trao quà tri ân.",
  },
  {
    src: `${folder}/13-mon-qua-tri-an.jpg`,
    height: 1440,
    alt: "Các thành viên trong đoàn trao quà cho một người dân tại nhà",
    caption: "Món quà gửi tới gia đình trong dịp kỷ niệm 19/12.",
  },
  {
    src: `${folder}/14-luu-niem-cung-gia-dinh.jpg`,
    height: 1440,
    alt: "Hai học sinh cùng các thành viên trong đoàn và gia đình chụp ảnh trước hiên nhà",
    caption: "Các em chụp ảnh lưu niệm cùng gia đình sau buổi thăm hỏi.",
  },
  {
    src: `${folder}/15-hanh-trinh-ve-dia-chi-do.jpg`,
    height: 1080,
    alt: "Đoàn và học sinh cầm băng rôn Hành trình về địa chỉ đỏ trước nhà bia hai mái",
    caption:
      "Học sinh Vĩnh Thực cùng các lực lượng địa phương trong hành trình “Về địa chỉ đỏ” trên quê hương xã đảo.",
  },
].map((photo) => ({ ...photo, width: 1920 }));
