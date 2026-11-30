window.QUIZ_LESSONS = [
  { id: "bai9", name: "Bài 9", title: "Tạo danh sách, bảng", color: "indigo" },
  { id: "bai10", name: "Bài 10", title: "Tạo liên kết", color: "sky" },
  { id: "bai11", name: "Bài 11", title: "Chèn tệp tin đa phương tiện và khung nội tuyến", color: "teal" },
  { id: "bai12", name: "Bài 12", title: "Tạo biểu mẫu", color: "amber" },
  { id: "bai13", name: "Bài 13", title: "Khái niệm, vai trò của CSS", color: "violet" },
  { id: "bai14", name: "Bài 14", title: "Định dạng văn bản bằng CSS", color: "rose" }
];

window.QUIZ_DATA = [
  // ==================== BÀI 9 (13 TN + 1 Đ/S) ====================
  {
    id: "b9-q1",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Thẻ HTML dùng để tạo các ô dữ liệu trong bảng là",
    options: {
      A: "<td>.",
      B: "<th>.",
      C: "<table>.",
      D: "<tr>."
    },
    answer: "A",
    explanation: "Thẻ <td> (table data) dùng để tạo ô dữ liệu thông thường; <th> là ô tiêu đề, <tr> là hàng, <table> là bảng."
  },
  {
    id: "b9-q2",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Khi tạo danh sách, thuộc tính type được dùng để làm gì?",
    options: {
      A: "Xác định giá trị bắt đầu đánh số, nhận giá trị là các số nguyên.",
      B: "Xác định kiểu danh sách.",
      C: "Xác định kiểu kí tự đầu dòng.",
      D: "Xác định kiểu đánh số, các kiểu đánh số là \"1\", \"A\", \"a\", \"I\" và \"i\"."
    },
    answer: "D",
    explanation: "Trong danh sách có thứ tự <ol>, thuộc tính type dùng để xác định kiểu đánh số gồm \"1\", \"A\", \"a\", \"I\", \"i\"."
  },
  {
    id: "b9-q3",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Phát biểu nào sau đây đúng?",
    options: {
      A: "Để thêm tiêu đề cho bảng, ta sử dụng thẻ <caption>, ngay trước thẻ <table>.",
      B: "Các dạng danh sách trong HTML cơ bản gồm danh sách có thứ tự và danh sách không có thứ tự.",
      C: "Để chọn kí tự đầu dòng, ta thiết lập giá trị của đặc tính list-style-type trong thuộc tính style bằng một trong 4 giá trị disc, circle, square và none.",
      D: "Sử dụng thuộc tính con length và height của thuộc tính style để điều chỉnh kích thước của bảng."
    },
    answer: "C",
    explanation: "C đúng theo SGK: dùng list-style-type với 4 giá trị disc, circle, square, none. A sai vì <caption> đặt ngay sau <table>; B thiếu danh sách mô tả; D sai vì dùng width và height."
  },
  {
    id: "b9-q4",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Để gộp ô trên cột, em sử dụng thuộc tính nào?",
    options: {
      A: "rowspan.",
      B: "colspan.",
      C: "colframe.",
      D: "rowsize."
    },
    answer: "A",
    explanation: "Gộp ô trên cột (theo chiều dọc, gộp nhiều hàng trên cùng một cột) dùng rowspan. Gộp ô trên hàng (theo chiều ngang, nhiều cột) dùng colspan."
  },
  {
    id: "b9-q5",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Để tạo danh sách có thứ tự, chúng ta sử dụng thẻ nào trong HTML?",
    options: {
      A: "<ul>",
      B: "<ol>",
      C: "<dl>",
      D: "<li>"
    },
    answer: "B",
    explanation: "<ol> (ordered list) tạo danh sách có thứ tự; <ul> là không có thứ tự; <dl> là danh sách mô tả."
  },
  {
    id: "b9-q6",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Thuộc tính nào được sử dụng để xác định kiểu đánh số trong danh sách có thứ tự?",
    options: {
      A: "start",
      B: "list-style-type",
      C: "type",
      D: "order"
    },
    answer: "C",
    explanation: "Thuộc tính type xác định kiểu đánh số (1, A, a, I, i), còn start xác định giá trị bắt đầu."
  },
  {
    id: "b9-q7",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Để tạo danh sách không có thứ tự, chúng ta sử dụng thẻ nào?",
    options: {
      A: "<ol>",
      B: "<dl>",
      C: "<ul>",
      D: "<li>"
    },
    answer: "C",
    explanation: "<ul> (unordered list) dùng để tạo danh sách không có thứ tự."
  },
  {
    id: "b9-q8",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Để thay đổi kí tự đầu dòng trong danh sách không có thứ tự, chúng ta sử dụng thuộc tính nào?",
    options: {
      A: "type",
      B: "list-style-type",
      C: "start",
      D: "bullet-type"
    },
    answer: "B",
    explanation: "Trong HTML5/CSS, để chọn kí tự đầu dòng cho <ul>, ta dùng đặc tính CSS list-style-type (disc, circle, square, none)."
  },
  {
    id: "b9-q9",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Thẻ nào được sử dụng để tạo danh sách mô tả?",
    options: {
      A: "<ul>",
      B: "<ol>",
      C: "<dl>",
      D: "<li>"
    },
    answer: "C",
    explanation: "<dl> (description list) dùng để tạo danh sách mô tả gồm các cặp <dt> và <dd>."
  },
  {
    id: "b9-q10",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 10",
    question: "Trong cấu trúc danh sách mô tả, thẻ <dt> có chức năng gì?",
    options: {
      A: "Định nghĩa từ khóa (tên mục)",
      B: "Mô tả của mục",
      C: "Tạo mục không có thứ tự",
      D: "Tạo mục có thứ tự"
    },
    answer: "A",
    explanation: "<dt> (description term) định nghĩa tên mục/từ khóa; <dd> (description details) chứa nội dung mô tả của mục."
  },
  {
    id: "b9-q11",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 11",
    question: "Thẻ/thuộc tính nào được sử dụng để thêm tiêu đề cho bảng trong HTML?",
    options: {
      A: "<caption>",
      B: "<title>",
      C: "<header>",
      D: "<thead>"
    },
    answer: "A",
    explanation: "Thẻ <caption> đặt ngay sau thẻ mở <table> dùng để thêm tiêu đề cho bảng."
  },
  {
    id: "b9-q12",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 12",
    question: "Để tạo một hàng trong bảng, chúng ta sử dụng thẻ nào?",
    options: {
      A: "<tr>",
      B: "<td>",
      C: "<th>",
      D: "<table>"
    },
    answer: "A",
    explanation: "Thẻ <tr> (table row) dùng để tạo một hàng trong bảng."
  },
  {
    id: "b9-q13",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "mcq",
    numberLabel: "Câu 13",
    question: "Để gộp ô trong một bảng, chúng ta sử dụng thuộc tính nào?",
    options: {
      A: "colspan và rowspan",
      B: "mergecell",
      C: "span",
      D: "cellmerge"
    },
    answer: "A",
    explanation: "colspan dùng để gộp ô theo cột (trên cùng hàng) và rowspan dùng để gộp ô theo hàng (trên cùng cột)."
  },
  {
    id: "b9-tf1",
    lessonId: "bai9",
    lessonName: "Bài 9",
    type: "tf",
    numberLabel: "Câu 1 (Đúng/Sai)",
    question: "HTML là một bộ quy tắc dùng để thiết lập cấu trúc và hiển thị nội dung trang web.",
    statements: [
      { key: "a", text: "HTML là viết tắt của cụm từ Hypertext Markup Language.", answer: true },
      { key: "b", text: "Thẻ <table> là thẻ đôi.", answer: true },
      { key: "c", text: "Trong sơ đồ hình cây HTML, phần tử <head> là phần tử gốc.", answer: false },
      { key: "d", text: "Mã HTML <Caption color=\"red\">Danh sách HS</caption> sẽ định dạng màu chữ đỏ cho nhãn của table “Danh sách HS”.", answer: false }
    ],
    explanation: "a) Đúng. b) Đúng (<table>...</table>). c) Sai vì phần tử gốc là <html>. d) Sai vì HTML5 không dùng thuộc tính color=\"red\" mà phải dùng style=\"color: red;\"."
  },

  // ==================== BÀI 10 (11 TN) ====================
  {
    id: "b10-q1",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Đoạn mã HTML dùng để tạo liên kết tới trang web https://www.google.com/ là:",
    options: {
      A: "<a url=\"https://www.google.com/\">Google</a>.",
      B: "<a href=\"https://www.google.com/\">Google</a>.",
      C: "<a link=\"https://www.google.com/\">Google</a>.",
      D: "<a domain=\"https://www.google.com/\">Google</a>."
    },
    answer: "B",
    explanation: "Thẻ <a> sử dụng thuộc tính href để chỉ định địa chỉ URL đích."
  },
  {
    id: "b10-q2",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Đoạn mã HTML dùng để tạo liên kết từ trang homepage.html tới trang product.html trong thư mục project là:",
    options: {
      A: "<a href=\"project/homepage.html\">Product List</a>.",
      B: "<a url=\"project/product\">Product List</a>.",
      C: "<a link=\"project/product.html\">Product List</a>.",
      D: "<a href=\"project/product.html\">Product List</a>."
    },
    answer: "D",
    explanation: "Đường dẫn tương đối từ vị trí hiện tại vào thư mục con project tới tệp product.html là project/product.html."
  },
  {
    id: "b10-q3",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Khi tạo liên kết tới một vị trí cụ thể trong cùng trang web, em cần tạo phần tử HTML có thuộc tính gì tại vị trí được liên kết đến?",
    options: {
      A: "Thuộc tính src.",
      B: "Thuộc tính target.",
      C: "Thuộc tính class.",
      D: "Thuộc tính id."
    },
    answer: "D",
    explanation: "Đặt thuộc tính id=\"ten_vi_tri\" tại phần tử đích và liên kết bằng href=\"#ten_vi_tri\"."
  },
  {
    id: "b10-q4",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Em cần viết đoạn mã HTML như thế nào để tạo đường liên kết từ hình ảnh tháp Eiffel được lưu trong tệp có đường dẫn images/eiffel.jpg tới trang info.html?",
    options: {
      A: "<a href=\"info.html\" src=\"images/eiffel.jpg\"></a>.",
      B: "<img src=\"images/eiffel.jpg\"><a href=\"info.html\"></a>.",
      C: "<a href=\"info.html\"><img src=\"images/eiffel.jpg\"></a>.",
      D: "<a src=\"info.html\"><img href=\"images/eiffel.jpg\"></a>."
    },
    answer: "C",
    explanation: "Đặt thẻ <img src=\"...\"> bên trong cặp thẻ <a href=\"...\">...</a> để biến hình ảnh thành liên kết."
  },
  {
    id: "b10-q5",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Thuộc tính nào của thẻ dùng để chỉ định nơi mở tài liệu được liên kết (VD: mở tài liệu trong một tab mới, mở tài liệu trong khung hiện tại,…)?",
    options: {
      A: "target.",
      B: "type.",
      C: "open.",
      D: "rel."
    },
    answer: "A",
    explanation: "Thuộc tính target (ví dụ target=\"_blank\" mở tab mới, target=\"_self\" mở tại khung hiện tại)."
  },
  {
    id: "b10-q6",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Thẻ nào trong HTML được dùng để tạo liên kết?",
    options: {
      A: "<b>.",
      B: "<i>.",
      C: "<a>.",
      D: "<l>."
    },
    answer: "C",
    explanation: "Thẻ <a> (anchor) dùng để tạo siêu liên kết."
  },
  {
    id: "b10-q7",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Trường hợp liên kết nào sau đây là liên kết ngoài?",
    options: {
      A: "Liên kết từ một trang web tới một trang web khác trên Internet.",
      B: "Liên kết tới trang web thuộc thư mục khác, dưới hai (hay nhiều) cấp.",
      C: "Liên kết tới vị trí khác trong cùng trang web.",
      D: "Liên kết tới trang web cùng thư mục."
    },
    answer: "A",
    explanation: "Liên kết ngoài trỏ tới tài liệu/trang web thuộc website khác trên Internet (thường dùng đường dẫn tuyệt đối)."
  },
  {
    id: "b10-q8",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Trong trường hợp trang web liên kết tới thuộc thư mục khác và ở mức trên, ta sử dụng các kí tự nào khi viết đường dẫn?",
    options: {
      A: "\"..\".",
      B: "\"../\".",
      C: "\"./\".",
      D: "\"/..\"."
    },
    answer: "B",
    explanation: "Kí hiệu \"../\" dùng để lùi ra một cấp thư mục cha trong đường dẫn tương đối."
  },
  {
    id: "b10-q9",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Thẻ HTML nào dùng để hiển thị ảnh trong trang web?",
    options: {
      A: "<image>.",
      B: "<pic>.",
      C: "<img>.",
      D: "<photo>."
    },
    answer: "C",
    explanation: "Thẻ <img> (image) dùng để nhúng hình ảnh vào trang web."
  },
  {
    id: "b10-q10",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 10",
    question: "Phát biểu nào sau đây sai?",
    options: {
      A: "Có hai loại URL chính là đường dẫn tuyệt đối và đường dẫn tương đối.",
      B: "Đường dẫn tương đối không yêu cầu giao thức hay tên miền mà chỉ cần tên đường dẫn.",
      C: "Các tệp có phần mở rộng .txt là các siêu văn bản.",
      D: "Siêu văn bản là loại văn bản mà nội dung của nó không chỉ chứa văn bản mà còn có thể chứa nhiều dạng dữ liệu khác như âm thanh, hình ảnh,… và đặc biệt là chứa các siêu liên kết tới siêu văn bản khác."
    },
    answer: "C",
    explanation: "Tệp .txt chỉ là văn bản thuần túy (plain text), không phải siêu văn bản (.html/.htm)."
  },
  {
    id: "b10-q11",
    lessonId: "bai10",
    lessonName: "Bài 10",
    type: "mcq",
    numberLabel: "Câu 11",
    question: "Phát biểu nào sau đây đúng?",
    options: {
      A: "Liên kết ngoài sử dụng đường dẫn tương đối.",
      B: "Thuộc tính id được gọi là mã định danh đoạn.",
      C: "Khi sử dụng liên kết trên mạng Internet (mà tài liệu không nằm trên máy chủ của mình), em cần phải sử dụng đường dẫn tương đối.",
      D: "Liên kết trong sử dụng đường dẫn tuyệt đối."
    },
    answer: "B",
    explanation: "Thuộc tính id được gọi là mã định danh đoạn (fragment identifier). Liên kết ngoài dùng đường dẫn tuyệt đối, liên kết trong thường dùng đường dẫn tương đối."
  },

  // ==================== BÀI 11 (8 TN) ====================
  {
    id: "b11-q1",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Thẻ nào được sử dụng để chèn ảnh vào trang web?",
    options: {
      A: "<img>",
      B: "<picture>",
      C: "<photo>",
      D: "<image>"
    },
    answer: "A",
    explanation: "Thẻ <img> là thẻ đơn chuẩn HTML dùng để chèn ảnh."
  },
  {
    id: "b11-q2",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Để chèn tệp âm thanh vào trang web, em sử dụng thẻ HTML nào?",
    options: {
      A: "<sound>.",
      B: "<music>.",
      C: "<audio>.",
      D: "<video>."
    },
    answer: "C",
    explanation: "Thẻ <audio> dùng để chèn âm thanh vào trang web."
  },
  {
    id: "b11-q3",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Trong trường hợp có nhiều video hoặc nhiều tệp âm thanh tương ứng với các định dạng khác nhau, em có thể sử dụng thẻ HTML nào để chỉ định các loại định dạng khác nhau?",
    options: {
      A: "type.",
      B: "source.",
      C: "control.",
      D: "form."
    },
    answer: "B",
    explanation: "Thẻ <source> đặt bên trong <video> hoặc <audio> để khai báo nhiều nguồn định dạng khác nhau."
  },
  {
    id: "b11-q4",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Em sử dụng thẻ HTML nào để tạo khung nội tuyến?",
    options: {
      A: "<frame>.",
      B: "<oframe>.",
      C: "<aframe>.",
      D: "<iframe>."
    },
    answer: "D",
    explanation: "<iframe> (inline frame) dùng để tạo khung nội tuyến nhúng trang web/tài liệu khác vào trang hiện tại."
  },
  {
    id: "b11-q5",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Để trình duyệt chạy video ngay khi hiển thị, em cần sử dụng thuộc tính nào cho thẻ <video>?",
    options: {
      A: "autoplay.",
      B: "controls.",
      C: "poster.",
      D: "active."
    },
    answer: "A",
    explanation: "Thuộc tính autoplay giúp video tự động phát ngay khi trang web tải/hiển thị."
  },
  {
    id: "b11-q6",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Thuộc tính nào của thẻ <img> là bắt buộc?",
    options: {
      A: "src.",
      B: "url.",
      C: "sizes.",
      D: "alt."
    },
    answer: "A",
    explanation: "Thuộc tính src (đường dẫn tệp ảnh) là bắt buộc để trình duyệt biết cần hiển thị ảnh nào."
  },
  {
    id: "b11-q7",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Thẻ <audio> không có thuộc tính nào sau đây?",
    options: {
      A: "preload.",
      B: "width.",
      C: "muted.",
      D: "autoplay."
    },
    answer: "B",
    explanation: "Thẻ <audio> chỉ phát âm thanh nên không có thuộc tính kích thước hình ảnh như width/height (chỉ <video> mới có)."
  },
  {
    id: "b11-q8",
    lessonId: "bai11",
    lessonName: "Bài 11",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Thuộc tính nào không có trong thẻ <audio>?",
    options: {
      A: "controls",
      B: "autoplay",
      C: "poster",
      D: "src"
    },
    answer: "C",
    explanation: "Thuộc tính poster (ảnh bìa trước khi phát) chỉ dành cho thẻ <video>, không có ở thẻ <audio>."
  },

  // ==================== BÀI 12 (9 TN) ====================
  {
    id: "b12-q1",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Em sử dụng cặp thẻ HTML nào để tạo biểu mẫu?",
    options: {
      A: "<table></table>.",
      B: "<form></form>.",
      C: "<iframe></iframe>.",
      D: "<model></model>."
    },
    answer: "B",
    explanation: "Cặp thẻ <form>...</form> dùng để tạo biểu mẫu web."
  },
  {
    id: "b12-q2",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Để tham chiếu tới dữ liệu đã nhập khi thực hiện tính toán hay gửi tới máy chủ, em cần sử dụng thuộc tính nào của phần tử input?",
    options: {
      A: "id.",
      B: "value.",
      C: "name.",
      D: "style."
    },
    answer: "C",
    explanation: "Thuộc tính name đặt tên cho dữ liệu của trường nhập để máy chủ hoặc script tham chiếu khi gửi biểu mẫu."
  },
  {
    id: "b12-q3",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Để tạo các lựa chọn trong danh sách thả xuống, em sử dụng thẻ HTML nào trong phần tử <select>?",
    options: {
      A: "choice.",
      B: "option.",
      C: "div.",
      D: "datalist."
    },
    answer: "B",
    explanation: "Bên trong <select>...</select>, mỗi lựa chọn được khai báo bằng thẻ <option>."
  },
  {
    id: "b12-q4",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Thuộc tính nào của thẻ <input> được sử dụng để xác định loại dữ liệu mà phần tử input chứa?",
    options: {
      A: "id",
      B: "name",
      C: "type",
      D: "value"
    },
    answer: "C",
    explanation: "Thuộc tính type xác định kiểu input (như text, password, radio, checkbox, submit, file...)."
  },
  {
    id: "b12-q5",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Phát biểu nào sau đây sai?",
    options: {
      A: "Thẻ <label> là thẻ đôi.",
      B: "Dữ liệu người dùng nhập vào biểu mẫu được xử lí tại chỗ hoặc gửi về máy chủ.",
      C: "Biểu mẫu hiển thị trên web và script xử lí dữ liệu đều thuộc phạm vi ngôn ngữ HTML.",
      D: "Ta thường xuyên gặp các biểu mẫu khi đăng kí tài khoản, mua hàng, tìm kiếm thông tin,…"
    },
    answer: "C",
    explanation: "HTML chỉ tạo giao diện hiển thị biểu mẫu; script xử lí dữ liệu thuộc ngôn ngữ lập trình khác (như JavaScript, PHP, Python...)."
  },
  {
    id: "b12-q6",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Phần tử fieldset của biểu mẫu được dùng để làm gì?",
    options: {
      A: "Nhóm các phần tử có liên quan trong biểu mẫu.",
      B: "Nhập dữ liệu.",
      C: "Chỉ định cho trình duyệt tự động lấy dữ liệu người dùng đã nhập trước đây.",
      D: "Kiểm tra tính hợp lệ của dữ liệu người dùng nhập vào."
    },
    answer: "A",
    explanation: "Thẻ <fieldset> dùng để nhóm các phần tử điều khiển có liên quan trong cùng một khung."
  },
  {
    id: "b12-q7",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Biểu mẫu web đầy đủ gồm mấy thành phần?",
    options: {
      A: "2.",
      B: "3.",
      C: "4.",
      D: "5."
    },
    answer: "A",
    explanation: "Theo SGK Tin học 12, biểu mẫu web đầy đủ gồm 2 thành phần: (1) Biểu mẫu hiển thị trên trang web (HTML) và (2) Các đoạn script xử lí dữ liệu."
  },
  {
    id: "b12-q8",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Phần tử nào của biểu mẫu xác định vùng nhập dữ liệu?",
    options: {
      A: "name.",
      B: "label.",
      C: "textarea.",
      D: "input."
    },
    answer: "D",
    explanation: "Phần tử <input> xác định vùng nhập dữ liệu phổ biến nhất trong biểu mẫu."
  },
  {
    id: "b12-q9",
    lessonId: "bai12",
    lessonName: "Bài 12",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Kiểu dữ liệu input của hình minh họa dưới đây là:",
    hasPasswordMockup: true,
    options: {
      A: "radio.",
      B: "password.",
      C: "text.",
      D: "file."
    },
    answer: "B",
    explanation: "Các kí tự nhập vào bị che thành dấu chấm tròn (••••••) là đặc trưng của type=\"password\"."
  },

  // ==================== BÀI 13 (10 TN + 3 Đ/S) ====================
  {
    id: "b13-q1",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Phát biểu nào sau đây đúng?",
    options: {
      A: "CSS là viết tắt của Cascading Sheets Style.",
      B: "Mỗi mẫu định dạng CSS chỉ dùng được một lần.",
      C: "CSS được dùng để thiết lập các mẫu định dạng dùng trong trang web.",
      D: "CSS sử dụng ngôn ngữ mô tả chung với HTML."
    },
    answer: "C",
    explanation: "CSS (Cascading Style Sheets) dùng để thiết lập các mẫu định dạng cho trang web, tách biệt với HTML và tái sử dụng nhiều lần."
  },
  {
    id: "b13-q2",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Phát biểu nào sau đây sai?",
    options: {
      A: "Cấu trúc tổng quát của CSS bao gồm các mẫu định dạng dùng để tạo khuôn cho các phần tử HTML của trang web.",
      B: "Các mẫu định dạng của CSS có thể được viết trong phần body của trang HTML.",
      C: "Các mẫu định dạng có thể viết trong tệp CSS ngoài và kết nối vào bất kì trang web nào.",
      D: "CSS sẽ giúp tách việc nhập nội dung trang web bằng thẻ HTML và việc định dạng thành hai công việc độc lập với nhau."
    },
    answer: "B",
    explanation: "Theo SGK, CSS trong (Internal CSS) được viết trong cặp thẻ <style> đặt trong phần <head>, không viết mẫu định dạng CSS trong phần <body>."
  },
  {
    id: "b13-q3",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Cấu trúc tổng quát của mỗi mẫu định dạng CSS có mấy phần?",
    options: {
      A: "2.",
      B: "3.",
      C: "4.",
      D: "5."
    },
    answer: "A",
    explanation: "Mỗi mẫu định dạng CSS gồm 2 phần: Bộ chọn (selector) và Vùng mô tả (declaration block)."
  },
  {
    id: "b13-q4",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Phương án nào sau đây không phải là một cách thiết lập CSS?",
    options: {
      A: "CSS ngoại tuyến.",
      B: "CSS ngoài.",
      C: "CSS trong.",
      D: "CSS nội tuyến."
    },
    answer: "A",
    explanation: "3 cách thiết lập CSS là: CSS trong (internal), CSS ngoài (external) và CSS nội tuyến (inline). Không có \"CSS ngoại tuyến\"."
  },
  {
    id: "b13-q5",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Vùng mô tả (declaration block) của một mẫu định dạng CSS có dạng như thế nào?",
    options: {
      A: "{thuộc tính=giá trị;}.",
      B: "{thuộc tính: giá trị,}.",
      C: "{thuộc tính: giá trị;}.",
      D: "{thuộc tính-giá trị,}."
    },
    answer: "C",
    explanation: "Vùng mô tả nằm trong cặp ngoặc nhọn { }, mỗi quy định gồm thuộc tính, dấu hai chấm :, giá trị và kết thúc bằng dấu chấm phẩy ;."
  },
  {
    id: "b13-q6",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Các mẫu định dạng CSS (CSS trong) được đặt trong cặp thẻ nào của tệp HTML?",
    options: {
      A: "<title></title>.",
      B: "<style></style>.",
      C: "<body></body>.",
      D: "<meta></meta>."
    },
    answer: "B",
    explanation: "CSS trong được viết bên trong cặp thẻ <style></style> đặt ở phần <head>."
  },
  {
    id: "b13-q7",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "1 pixel bằng bao nhiêu cm?",
    options: {
      A: "2,45/96.",
      B: "2,46/95.",
      C: "2,49/65.",
      D: "2,54/96."
    },
    answer: "D",
    explanation: "1 inch = 2,54 cm = 96 px ⇒ 1 px = 2,54/96 cm."
  },
  {
    id: "b13-q8",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Mẫu CSS gồm hai quy định, chữ màu nâu và cỡ chữ 12 cho tất cả các thẻ p là",
    options: {
      A: "p {font-color: brown; font-size: 12px;}.",
      B: "p {color: brown; text-size: 12px;}.",
      C: "p {color: brown; font-size: 12px;}.",
      D: "p {text-color: brown; font-size: 12px;}."
    },
    answer: "C",
    explanation: "Dùng color để đặt màu chữ và font-size để đặt cỡ chữ."
  },
  {
    id: "b13-q9",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Mẫu CSS dùng để định dạng chữ in nghiêng cho tất cả các thẻ p là:",
    options: {
      A: "p {font-size: italics;}.",
      B: "p {font-weight: italics;}.",
      C: "p {font-family: italics;}.",
      D: "p {font-style: italics;}."
    },
    answer: "D",
    explanation: "Dùng thuộc tính font-style để chỉnh chữ in nghiêng (lưu ý: trong chuẩn CSS thực tế viết là italic không có s)."
  },
  {
    id: "b13-q10",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "mcq",
    numberLabel: "Câu 10",
    question: "Mẫu CSS dùng để định dạng chữ đậm cho đồng thời các thẻ h1, h2, h3 là",
    options: {
      A: "h1, h2, h3 {font- style: bold;}.",
      B: "h1, h2, h3 {font- family: bold;}.",
      C: "h1, h2, h3 {font-type: bold;}.",
      D: "h1, h2, h3 {font-weight: bold;}."
    },
    answer: "D",
    explanation: "Thuộc tính font-weight: bold dùng để định dạng chữ đậm cho bộ chọn nhóm h1, h2, h3."
  },
  {
    id: "b13-tf1",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "tf",
    numberLabel: "Câu 1 (Đúng/Sai)",
    question: "Một giáo viên muốn tạo trang web cung cấp tài liệu cho học sinh tự học môn Tin học. Trang web sẽ bao gồm ba trang chính là Giới thiệu, Tài liệu và Liên hệ. Giáo viên cần tạo phần đầu trang cho tất cả các trang của website có thanh điều hướng (Menu), trong đó mỗi mục liên kết tới một trang web trong website.",
    statements: [
      { key: "a", text: "Website sẽ bao gồm 3 tệp tin có phần mở rộng là .html", answer: true },
      { key: "b", text: "Thanh điều hướng có 3 mục có tên Giới thiệu, Tài liệu và Liên hệ.", answer: true },
      { key: "c", text: "Thanh điều hướng luôn cố định ở góc trên bên phải của phần đầu trang.", answer: false },
      { key: "d", text: "Khi thay đổi tên trang Liên hệ thành Thông tin, mục Liên hệ trên thanh điều hướng cũng đổi tên thành Thông tin.", answer: true }
    ],
    explanation: "a) Đúng, 3 trang ứng với 3 tệp .html. b) Đúng. c) Sai, vị trí thanh điều hướng có thể tùy chỉnh (trái, giữa, phải...). d) Đúng, tên mục trên menu đồng bộ theo tên trang."
  },
  {
    id: "b13-tf2",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "tf",
    numberLabel: "Câu 2 (Đúng/Sai)",
    question: "Một bạn học sinh thực hiện tạo website cá nhân gồm các trang web sau: Trang Giới thiệu cung cấp thông tin cá nhân gồm tên, ảnh đại diện và mô tả ngắn về bản thân; Trang Dự án cung cấp danh sách dự án mà bạn đã tham gia, trong đó có hình ảnh và video minh hoạ cho mỗi dự án; Trang Blog chia sẻ những suy nghĩ, trải nghiệm về các lĩnh vực mà bạn quan tâm. Các trang đều có liên kết tới trang mạng xã hội của bạn.",
    statements: [
      { key: "a", text: "Thanh điều hướng của trang web cần có ít nhất 3 mục (nội dung) tương ứng với 3 trang web Giới thiệu, Dự án và Blog.", answer: true },
      { key: "b", text: "Liên kết tới trang mạng xã hội của cá nhân được tạo bằng siêu liên kết đặt trong phần chân trang.", answer: true },
      { key: "c", text: "Trong trang Dự án, không có cách nào để hiển thị nhiều hình ảnh/video về một dự án trong cùng một khối.", answer: false },
      { key: "d", text: "Các phần mềm chỉ cho phép xem trước hoạt động của trang web trên thiết bị duy nhất là máy tính để bàn.", answer: false }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai, hoàn toàn có thể nhóm/chèn nhiều ảnh và video trong cùng một khối/bố cục. d) Sai, có thể xem trước trên cả máy tính, máy tính bảng và điện thoại."
  },
  {
    id: "b13-tf3",
    lessonId: "bai13",
    lessonName: "Bài 13",
    type: "tf",
    numberLabel: "Câu 3 (Đúng/Sai)",
    question: "Một bạn học sinh muốn làm website chia sẻ sở thích nấu ăn của mình. Website có một trang Công thức để liệt kê các công thức nấu ăn bạn yêu thích, trong đó các món ăn được phân chia theo các danh mục như món chính, món tráng miệng, đồ uống,... Với mỗi món ăn, bạn đó muốn trình bày công thức, cách chọn nguyên liệu và video hướng dẫn chi tiết. Video này thường được bạn đăng trên YouTube trước đó.",
    statements: [
      { key: "a", text: "Trong mục (nội dung) có tên Công thức trên thanh điều hướng, có thể tạo nhiều mục con tương ứng với các danh mục món ăn đã cho.", answer: true },
      { key: "b", text: "Khi cần đăng video về một món ăn, bạn HS cần phải tải video đã đăng trên YouTube về máy tính cá nhân, sau đó thêm video này vào nội dung của trang web bằng cách thêm đối tượng hình ảnh/video.", answer: false },
      { key: "c", text: "Các nội dung về một món ăn phải được sắp xếp lần lượt từ trên xuống dưới, không thể sắp xếp để phần văn bản và hình ảnh trên cùng một dòng.", answer: false },
      { key: "d", text: "Các phần mềm tạo trang web chỉ hỗ trợ tệp ảnh có định dạng jpeg, ngoài ra không hỗ trợ các định dạng ảnh khác.", answer: false }
    ],
    explanation: "a) Đúng. b) Sai, có thể nhúng trực tiếp bằng liên kết YouTube/iframe mà không cần tải về. c) Sai, có thể chia cột để đặt văn bản và ảnh cạnh nhau. d) Sai, còn hỗ trợ png, gif, webp, svg..."
  },

  // ==================== BÀI 14 (12 TN + 3 Đ/S) ====================
  {
    id: "b14-q1",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Kí hiệu nào sau đây cho biết một mẫu định dạng cùng với thuộc tính tương ứng sẽ được ưu tiên cao nhất mà không phụ thuộc vào vị trí của mẫu trong CSS?",
    options: {
      A: "*.",
      B: "important!.",
      C: "!important.",
      D: "important."
    },
    answer: "C",
    explanation: "Từ khóa !important đặt sau giá trị thuộc tính giúp quy định CSS đó có mức ưu tiên cao nhất."
  },
  {
    id: "b14-q2",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Thuộc tính nào sau đây trong CSS dùng để chọn phông chữ cho văn bản?",
    options: {
      A: "font-size.",
      B: "font-style.",
      C: "font-family.",
      D: "font-weight."
    },
    answer: "C",
    explanation: "font-family dùng để chọn tên phông chữ hoặc họ phông chữ."
  },
  {
    id: "b14-q3",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Phông chữ sans-serif có đặc điểm gì sau đây?",
    options: {
      A: "Chữ có chân.",
      B: "Chữ không chân.",
      C: "Chữ chiều rộng đều nhau.",
      D: "Chữ kiểu viết tay."
    },
    answer: "B",
    explanation: "sans-serif là chữ không chân (ví dụ Arial, Helvetica); serif là chữ có chân; monospace có chiều rộng đều nhau."
  },
  {
    id: "b14-q4",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Thuộc tính nào sau đây trong CSS dùng để thiết lập kích thước chữ?",
    options: {
      A: "font-family.",
      B: "font-style.",
      C: "font-size.",
      D: "color."
    },
    answer: "C",
    explanation: "font-size dùng để thiết lập kích thước (cỡ) chữ."
  },
  {
    id: "b14-q5",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Thuộc tính nào dùng để thiết lập kiểu chữ nghiêng?",
    options: {
      A: "font-weight.",
      B: "font-style.",
      C: "font-family.",
      D: "font-size."
    },
    answer: "B",
    explanation: "font-style: italic dùng để thiết lập kiểu chữ nghiêng."
  },
  {
    id: "b14-q6",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Thuộc tính nào sau đây căn lề cho văn bản trong CSS?",
    options: {
      A: "line-height.",
      B: "text-align.",
      C: "font-style.",
      D: "text-decoration."
    },
    answer: "B",
    explanation: "text-align (left, right, center, justify) dùng để căn lề văn bản."
  },
  {
    id: "b14-q7",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Thuộc tính text-indent dùng để làm việc gì sau đây?",
    options: {
      A: "Tạo khoảng cách giữa các dòng.",
      B: "Thụt lề dòng đầu tiên của đoạn văn.",
      C: "Căn chỉnh văn bản.",
      D: "Trang trí dòng văn bản."
    },
    answer: "B",
    explanation: "text-indent dùng để thụt lề dòng đầu tiên của đoạn văn bản."
  },
  {
    id: "b14-q8",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Mẫu CSS định dạng dòng đầu tiên của đoạn văn bản thụt vào bằng 3 kí tự là mẫu nào sau đây?",
    options: {
      A: "p {text-align: 3ex;}.",
      B: "p {text-align: 3em;}.",
      C: "p {text-indent: 3em;}.",
      D: "p {text-indent: 3pt;}."
    },
    answer: "C",
    explanation: "text-indent thụt lề dòng đầu tiên và 3em tương ứng khoảng 3 lần kích thước chữ hiện tại."
  },
  {
    id: "b14-q9",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Để tạo văn bản màu xanh dương và căn giữa cho tất cả các thẻ <h2>, bạn sẽ viết mã nào sau đây?",
    options: {
      A: "h2 {color: blue; text-align: right;}.",
      B: "h2 {color: blue; text-align: center;}.",
      C: "h2 {color: green; text-align: center;}.",
      D: "h2 {color: blue; text-decoration: center;}."
    },
    answer: "B",
    explanation: "color: blue cho màu xanh dương và text-align: center để căn giữa."
  },
  {
    id: "b14-q10",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 10",
    question: "Để tạo phông chữ đậm và nghiêng cho thẻ <strong> và <em>, bạn viết mã nào sau đây?",
    options: {
      A: "strong {font-style: bold;} em {font-weight: italics;}.",
      B: "strong, em {font-weight: bold; font-style: italic;}.",
      C: "strong {font-family: italic;} em {font-style: bold;}.",
      D: "strong {bold;} em {italic;}."
    },
    answer: "B",
    explanation: "font-weight: bold là chữ đậm, font-style: italic là chữ nghiêng, viết gộp cho bộ chọn strong, em."
  },
  {
    id: "b14-q11",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 11",
    question: "Để thụt lề dòng đầu tiên của đoạn văn <p> là 20px, bạn sẽ viết mã nào sau đây?",
    options: {
      A: "p {margin: 20px;}.",
      B: "p {text-indent: 20px;}.",
      C: "p {padding: 20px;}.",
      D: "p {line-height: 20px;}."
    },
    answer: "B",
    explanation: "Thuộc tính text-indent: 20px thụt lề dòng đầu tiên của thẻ <p> vào 20px."
  },
  {
    id: "b14-q12",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "mcq",
    numberLabel: "Câu 12",
    question: "Nếu muốn tạo văn bản có đường kẻ dưới cho tất cả các thẻ <a> và màu chữ xanh lá cây, bạn viết mã nào sau đây?",
    options: {
      A: "a {text-decoration: underline; color: red;}.",
      B: "a {underline: true; color: green;}.",
      C: "a {text-decoration: underline; color: green;}.",
      D: "a {font-style: underline; color: green;}."
    },
    answer: "C",
    explanation: "text-decoration: underline tạo gạch chân và color: green đặt màu xanh lá cây."
  },
  {
    id: "b14-tf1",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "tf",
    numberLabel: "Câu 1 (Đúng/Sai)",
    question: "CSS hỗ trợ việc định dạng phông chữ với nhiều thuộc tính khác nhau. Hãy xác định đúng/sai cho các phát biểu sau:",
    statements: [
      { key: "a", text: "Thuộc tính font-family dùng để chọn phông chữ cho văn bản.", answer: true },
      { key: "b", text: "Các phông chữ trong thuộc tính font-family phải được đặt trong dấu nháy kép hoặc nháy đơn, kể cả khi không có dấu cách.", answer: false },
      { key: "c", text: "Thuộc tính font-size có thể thiết lập cỡ chữ bằng đơn vị tương đối hoặc tuyệt đối.", answer: true },
      { key: "d", text: "Các giá trị của font-style có hai lựa chọn là normal và italics.", answer: false }
    ],
    explanation: "a) Đúng. b) Sai, chỉ cần đặt trong dấu nháy khi tên phông chữ có dấu cách (vd \"Times New Roman\"). c) Đúng (px, pt, cm... hoặc em, rem, %...). d) Sai, giá trị chuẩn gồm normal, italic (không có s) và oblique."
  },
  {
    id: "b14-tf2",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "tf",
    numberLabel: "Câu 2 (Đúng/Sai)",
    question: "CSS cho phép thiết lập màu sắc cho văn bản bằng thuộc tính color. Hãy xác định đúng/sai các phát biểu sau:",
    statements: [
      { key: "a", text: "Thuộc tính color có thể nhận giá trị là tên màu hoặc mã màu.", answer: true },
      { key: "b", text: "Màu sắc trong CSS chỉ có thể thiết lập cho các phần tử văn bản.", answer: false },
      { key: "c", text: "Màu sắc của tất cả các phần tử trong một trang web có thể được thiết lập đồng thời bằng kí tự *.", answer: true },
      { key: "d", text: "Màu sắc có thể được định nghĩa theo hệ màu RGB trong CSS.", answer: true }
    ],
    explanation: "a) Đúng. b) Sai, còn đặt được màu nền (background-color), màu viền (border-color)... c) Đúng, bộ chọn toàn cục * chọn tất cả phần tử. d) Đúng (rgb(...))."
  },
  {
    id: "b14-tf3",
    lessonId: "bai14",
    lessonName: "Bài 14",
    type: "tf",
    numberLabel: "Câu 3 (Đúng/Sai)",
    question: "Chiều cao dòng văn bản và căn lề được thiết lập bằng CSS. Hãy xác định đúng/sai các phát biểu sau:",
    statements: [
      { key: "a", text: "Thuộc tính line-height thiết lập khoảng cách giữa các đường cơ sở của các dòng văn bản trong một đoạn.", answer: true },
      { key: "b", text: "Giá trị của line-height có thể được thiết lập bằng đơn vị tuyệt đối hoặc tương đối.", answer: true },
      { key: "c", text: "Thuộc tính text-align chỉ có ba giá trị là left, center và right.", answer: false },
      { key: "d", text: "Thuộc tính text-indent dùng để thụt lề dòng đầu tiên trong đoạn văn bản.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai, còn có giá trị justify (căn đều hai bên). d) Đúng."
  }
];
