export interface ResultLinkItem {
  url: string;
  label: string;
  sourceLabel: string;
  description: string;
  title?: string;
  kind?: 'document' | 'folder' | 'video';
  embedUrl?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  path: string;
  chapterLabel: string;
  shortTitle: string;
  title: string;
  cardSummaryPlaceholder: string;
  resultLink?: ResultLinkItem;
  resultLinks?: ResultLinkItem[];
  accentColor: string;
  accentSoftBg: string;
  accentText: string;
  imageUrl: string;
  imageAlt: string;
  objectivePlaceholder: string;
  processSteps: {
    index: string;
    label: string;
    placeholder: string;
  }[];
  showcasePlaceholder: string;
  attachments: {
    typeLabel: string;
    ratioHint: string;
    titlePlaceholder: string;
    descriptionPlaceholder: string;
  }[];
  toolsPlaceholder: {
    slot: string;
    namePlaceholder: string;
    rolePlaceholder: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    number: '01',
    slug: 'project-01',
    path: '/projects/project-01',
    chapterLabel: 'Chương 1',
    shortTitle: 'Quản lý tệp tin và thư mục',
    title: 'Thao tác cơ bản với tệp tin và thư mục',
    cardSummaryPlaceholder:
      'File kết quả bài tập Chương 1 lưu trên Google Docs.',
    resultLink: {
      url: 'https://docs.google.com/document/d/1EmSQ8ze5x1fR58ivIZH5sqOKFZTGixwU/edit?usp=drivesdk&ouid=115749225996420279394&rtpof=true&sd=true',
      label: 'Mở tài liệu kết quả',
      sourceLabel: 'Google Docs · docs.google.com',
      description:
        'Tài liệu kết quả bài tập Chương 1 (Thao tác cơ bản với tệp tin và thư mục) trên Google Docs.',
    },
    accentColor: '#1E40AF',
    accentSoftBg: '#EFF4FF',
    accentText: '#1E3A8A',
    imageUrl: '/src/assets/images/project_01_files_1797614677645.jpg',
    imageAlt: 'Ảnh minh họa tối giản cho Chương 1: tệp tài liệu và khay lưu trữ được sắp xếp gọn gàng',
    objectivePlaceholder:
      '[Điền mục tiêu học tập và yêu cầu chính của bài tập Chương 1 tại đây. Có thể trình bày theo 2–3 ý ngắn về mục đích tổ chức, phân loại và quản lý dữ liệu cá nhân.]',
    processSteps: [
      {
        index: '01',
        label: 'Bước chuẩn bị',
        placeholder: '[Ghi lại bước đầu tiên khi tiếp cận và lập cấu trúc thực hiện bài tập.]',
      },
      {
        index: '02',
        label: 'Bước triển khai',
        placeholder: '[Mô tả các thao tác chính hoặc quy trình thực hiện trong bài tập này.]',
      },
      {
        index: '03',
        label: 'Bước kiểm tra và hoàn thiện',
        placeholder: '[Ghi chú quá trình rà soát, đặt tên, sắp xếp lại hoặc xuất sản phẩm cuối.]',
      },
    ],
    showcasePlaceholder:
      '[Khu vực trưng bày sản phẩm chính của Project 01 — chèn ảnh chụp màn hình, sơ đồ cây thư mục hoặc bản trình bày kết quả.]',
    attachments: [
      {
        typeLabel: 'Hình ảnh',
        ratioHint: 'Tỷ lệ 16:9',
        titlePlaceholder: '[Tên hình ảnh minh họa 01]',
        descriptionPlaceholder: '[Chú thích ngắn cho hình ảnh đính kèm.]',
      },
      {
        typeLabel: 'Video',
        ratioHint: 'MP4 / Liên kết',
        titlePlaceholder: '[Tên video quay thao tác thực hành]',
        descriptionPlaceholder: '[Chú thích hoặc thời lượng video khi cập nhật.]',
      },
      {
        typeLabel: 'Tài liệu',
        ratioHint: 'PDF / DOCX',
        titlePlaceholder: '[Tên tệp tài liệu đính kèm]',
        descriptionPlaceholder: '[Mô tả ngắn về báo cáo hoặc tệp tham khảo.]',
      },
    ],
    toolsPlaceholder: [
      {
        slot: 'Công cụ 01',
        namePlaceholder: '[Tên phần mềm / hệ điều hành]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 02',
        namePlaceholder: '[Tên công cụ lưu trữ đám mây]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 03',
        namePlaceholder: '[Tên công cụ hỗ trợ bổ sung]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
    ],
  },
  {
    id: 'project-02',
    number: '02',
    slug: 'project-02',
    path: '/projects/project-02',
    chapterLabel: 'Chương 2',
    shortTitle: 'Thông tin học thuật',
    title: 'Tìm kiếm và đánh giá thông tin học thuật',
    cardSummaryPlaceholder:
      'File kết quả bài tập Chương 2 lưu trên Google Docs.',
    resultLink: {
      url: 'https://docs.google.com/document/d/1V0a259-yLjRMFbGGO3uYQk7UI1JMXgaB/edit?usp=drivesdk&ouid=115749225996420279394&rtpof=true&sd=true',
      label: 'Mở tài liệu kết quả',
      sourceLabel: 'Google Docs · docs.google.com',
      description:
        'Tài liệu kết quả bài tập Chương 2 (Tìm kiếm và đánh giá thông tin học thuật) trên Google Docs.',
    },
    accentColor: '#0F766E',
    accentSoftBg: '#EEF8F6',
    accentText: '#115E59',
    imageUrl: '/src/assets/images/project_02_research_1797614679210.jpg',
    imageAlt: 'Ảnh minh họa tối giản cho Chương 2: thấu kính quang học, sổ ghi chép mở và khối gốm xanh ngọc',
    objectivePlaceholder:
      '[Điền mục tiêu của bài tập Chương 2 tại đây: ví dụ kỹ năng xây dựng từ khóa, tìm nguồn tài liệu đáng tin cậy và tiêu chí đánh giá độ xác thực của thông tin học thuật.]',
    processSteps: [
      {
        index: '01',
        label: 'Xác định đề tài và từ khóa',
        placeholder: '[Ghi lại câu hỏi nghiên cứu và các từ khóa đã lựa chọn.]',
      },
      {
        index: '02',
        label: 'Thu thập và sàng lọc nguồn',
        placeholder: '[Mô tả cách tìm kiếm trên các cơ sở dữ liệu và tiêu chí lựa chọn tài liệu.]',
      },
      {
        index: '03',
        label: 'Đánh giá và tổng hợp',
        placeholder: '[Ghi chú quá trình kiểm chứng độ tin cậy và trích dẫn nguồn thông tin.]',
      },
    ],
    showcasePlaceholder:
      '[Khu vực trưng bày sản phẩm chính của Project 02 — chèn bảng đánh giá nguồn, danh mục tài liệu tham khảo hoặc tóm tắt kết quả tìm kiếm.]',
    attachments: [
      {
        typeLabel: 'Hình ảnh',
        ratioHint: 'Tỷ lệ 16:9',
        titlePlaceholder: '[Tên ảnh chụp quy trình tìm kiếm]',
        descriptionPlaceholder: '[Chú thích ngắn cho hình ảnh minh họa.]',
      },
      {
        typeLabel: 'Video',
        ratioHint: 'MP4 / Liên kết',
        titlePlaceholder: '[Tên video trình bày hoặc thuyết minh]',
        descriptionPlaceholder: '[Chú thích ngắn khi bạn bổ sung đường dẫn.]',
      },
      {
        typeLabel: 'Tài liệu',
        ratioHint: 'PDF / XLSX',
        titlePlaceholder: '[Bảng tổng hợp nguồn học thuật]',
        descriptionPlaceholder: '[Tệp danh mục tài liệu hoặc phiếu đánh giá nguồn.]',
      },
    ],
    toolsPlaceholder: [
      {
        slot: 'Công cụ 01',
        namePlaceholder: '[Tên công cụ tìm kiếm học thuật]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 02',
        namePlaceholder: '[Tên công cụ quản lý trích dẫn]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 03',
        namePlaceholder: '[Tên công cụ ghi chú / tổng hợp]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
    ],
  },
  {
    id: 'project-03',
    number: '03',
    slug: 'project-03',
    path: '/projects/project-03',
    chapterLabel: 'Chương 3',
    shortTitle: 'Viết Prompt hiệu quả',
    title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    cardSummaryPlaceholder:
      'File kết quả bài tập Chương 3 lưu trên Google Docs.',
    resultLink: {
      url: 'https://docs.google.com/document/d/1CtPKxeFqGCsLsFO8YG84nSimJCq0RCFewOmuRnh2N0s/edit?usp=drivesdk&usp=embed_facebook',
      label: 'Mở tài liệu kết quả',
      sourceLabel: 'Google Docs · docs.google.com',
      description:
        'Tài liệu kết quả bài tập Chương 3 (Viết Prompt hiệu quả cho các tác vụ học tập) trên Google Docs.',
    },
    accentColor: '#3730A3',
    accentSoftBg: '#F1F2FE',
    accentText: '#312E81',
    imageUrl: '/src/assets/images/project_03_prompts_1797614679118.jpg',
    imageAlt: 'Ảnh minh họa tối giản cho Chương 3: các khối lăng kính mờ xếp thành hàng trật tự cùng khối chàm đậm',
    objectivePlaceholder:
      '[Điền mục tiêu của bài tập Chương 3 tại đây: ví dụ cách cấu trúc câu lệnh rõ ràng, thiết lập ngữ cảnh, vai trò và tinh chỉnh Prompt qua nhiều lần thử nghiệm.]',
    processSteps: [
      {
        index: '01',
        label: 'Xác định bài toán và ngữ cảnh',
        placeholder: '[Ghi chú mục tiêu đầu ra, đối tượng người đọc và giới hạn cần thiết.]',
      },
      {
        index: '02',
        label: 'Soạn thảo và thử nghiệm Prompt',
        placeholder: '[Trình bày các phiên bản Prompt thử nghiệm và điểm khác biệt chính.]',
      },
      {
        index: '03',
        label: 'So sánh và tối ưu kết quả',
        placeholder: '[Ghi lại nhận xét về chất lượng phản hồi sau mỗi lần cải tiến câu lệnh.]',
      },
    ],
    showcasePlaceholder:
      '[Khu vực trưng bày sản phẩm chính của Project 03 — chèn cấu trúc Prompt mẫu, bảng so sánh trước/sau khi tối ưu hoặc kết quả đầu ra.]',
    attachments: [
      {
        typeLabel: 'Hình ảnh',
        ratioHint: 'Tỷ lệ 16:9',
        titlePlaceholder: '[Tên ảnh minh họa kết quả thử nghiệm]',
        descriptionPlaceholder: '[Chú thích ngắn cho ảnh chụp màn hình.]',
      },
      {
        typeLabel: 'Video',
        ratioHint: 'MP4 / Liên kết',
        titlePlaceholder: '[Tên video demo quy trình tối ưu Prompt]',
        descriptionPlaceholder: '[Chú thích ngắn cho video đính kèm.]',
      },
      {
        typeLabel: 'Tài liệu',
        ratioHint: 'PDF / DOCX',
        titlePlaceholder: '[Tập hợp thư viện Prompt học tập]',
        descriptionPlaceholder: '[Mô tả ngắn về tệp tổng hợp câu lệnh.]',
      },
    ],
    toolsPlaceholder: [
      {
        slot: 'Công cụ 01',
        namePlaceholder: '[Tên trợ lý AI ngôn ngữ sử dụng]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 02',
        namePlaceholder: '[Tên công cụ lưu trữ và so sánh văn bản]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 03',
        namePlaceholder: '[Tên công cụ hỗ trợ bổ sung]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
    ],
  },
  {
    id: 'project-04',
    number: '04',
    slug: 'project-04',
    path: '/projects/project-04',
    chapterLabel: 'Chương 4',
    shortTitle: 'Hợp tác trực tuyến',
    title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    cardSummaryPlaceholder:
      'Thư mục kết quả bài tập Chương 4 lưu trên Google Drive.',
    resultLink: {
      url: 'https://drive.google.com/drive/folders/1N8kRUq3gXBPjBMoJ_SbXjFTN0Q9yUKCj?usp=drive_link',
      label: 'Mở thư mục kết quả',
      sourceLabel: 'Google Drive · drive.google.com',
      description:
        'Thư mục chứa kết quả bài tập nhóm Chương 4 trên Google Drive.',
    },
    accentColor: '#9F1239',
    accentSoftBg: '#FDF2F4',
    accentText: '#881337',
    imageUrl: '/src/assets/images/project_04_collab_1797614681116.jpg',
    imageAlt: 'Ảnh minh họa tối giản cho Chương 4: các vòng gốm đan xen và đĩa kính đỏ trầm biểu trưng sự kết nối',
    objectivePlaceholder:
      '[Điền mục tiêu của bài tập Chương 4 tại đây: ví dụ kỹ năng phân công công việc, quản lý tiến độ, giao tiếp và đồng chỉnh sửa tài liệu trên nền tảng trực tuyến.]',
    processSteps: [
      {
        index: '01',
        label: 'Thiết lập không gian làm việc nhóm',
        placeholder: '[Ghi chú cách tổ chức kênh trao đổi, bảng công việc và phân quyền.]',
      },
      {
        index: '02',
        label: 'Phối hợp và theo dõi tiến độ',
        placeholder: '[Mô tả quá trình phân chia nhiệm vụ, trao đổi phản hồi và cập nhật phiên bản.]',
      },
      {
        index: '03',
        label: 'Tổng hợp và nghiệm thu nhóm',
        placeholder: '[Ghi chú cách hoàn thiện sản phẩm chung và rút kinh nghiệm sau dự án.]',
      },
    ],
    showcasePlaceholder:
      '[Khu vực trưng bày sản phẩm chính của Project 04 — chèn ảnh chụp bảng kế hoạch, không gian cộng tác hoặc sản phẩm hoàn chỉnh của nhóm.]',
    attachments: [
      {
        typeLabel: 'Hình ảnh',
        ratioHint: 'Tỷ lệ 16:9',
        titlePlaceholder: '[Tên ảnh không gian làm việc nhóm]',
        descriptionPlaceholder: '[Chú thích ngắn về nội dung minh họa.]',
      },
      {
        typeLabel: 'Video',
        ratioHint: 'MP4 / Liên kết',
        titlePlaceholder: '[Tên video tổng kết quá trình phối hợp]',
        descriptionPlaceholder: '[Chú thích ngắn khi bạn bổ sung video.]',
      },
      {
        typeLabel: 'Tài liệu',
        ratioHint: 'PDF / PPTX',
        titlePlaceholder: '[Báo cáo tiến độ / biên bản họp nhóm]',
        descriptionPlaceholder: '[Mô tả ngắn về tài liệu đính kèm.]',
      },
    ],
    toolsPlaceholder: [
      {
        slot: 'Công cụ 01',
        namePlaceholder: '[Tên nền tảng quản lý công việc]',
        rolePlaceholder: '[Vai trò sử dụng trong dự án nhóm]',
      },
      {
        slot: 'Công cụ 02',
        namePlaceholder: '[Tên công cụ đồng soạn thảo tài liệu]',
        rolePlaceholder: '[Vai trò sử dụng trong dự án nhóm]',
      },
      {
        slot: 'Công cụ 03',
        namePlaceholder: '[Tên công cụ họp và trao đổi trực tuyến]',
        rolePlaceholder: '[Vai trò sử dụng trong dự án nhóm]',
      },
    ],
  },
  {
    id: 'project-05',
    number: '05',
    slug: 'project-05',
    path: '/projects/project-05',
    chapterLabel: 'Chương 5',
    shortTitle: 'Hành trình khám phá AI',
    title: 'Hành trình khám phá AI và Công nghệ số trong lĩnh vực chuyên ngành',
    cardSummaryPlaceholder:
      'Gồm báo cáo trên Google Drive và video trên YouTube.',
    resultLinks: [
      {
        kind: 'folder',
        title: 'Báo cáo kết quả bài tập 5',
        url: 'https://drive.google.com/drive/folders/1N8kRUq3gXBPjBMoJ_SbXjFTN0Q9yUKCj?usp=drive_link',
        label: 'Mở báo cáo kết quả',
        sourceLabel: 'Google Drive · drive.google.com',
        description:
          'Thư mục lưu báo cáo kết quả bài tập Chương 5 trên Google Drive.',
      },
      {
        kind: 'video',
        title: 'Video kết quả bài tập 5',
        url: 'https://www.youtube.com/watch?v=_GSrXNWNOi0',
        embedUrl: 'https://www.youtube-nocookie.com/embed/_GSrXNWNOi0',
        label: 'Mở video trên YouTube',
        sourceLabel: 'YouTube · youtube.com',
        description:
          'Video kết quả bài tập Chương 5. Phát trực tiếp ở khung trên hoặc mở trên YouTube.',
      },
    ],
    accentColor: '#6D28D9',
    accentSoftBg: '#F6F2FE',
    accentText: '#5B21B6',
    imageUrl: '/src/assets/images/project_05_genai_1797614680477.jpg',
    imageAlt: 'Ảnh minh họa tối giản cho Chương 5: dải kính tím trong suốt uốn lượn bên hai khối thạch cao trắng',
    objectivePlaceholder:
      '[Điền mục tiêu của bài tập Chương 5 tại đây: ví dụ ứng dụng AI tạo sinh để hỗ trợ lên ý tưởng, phác thảo, thiết kế hoặc biên tập nội dung đa phương tiện.]',
    processSteps: [
      {
        index: '01',
        label: 'Phát triển ý tưởng ban đầu',
        placeholder: '[Ghi chú chủ đề, thông điệp muốn truyền tải và định dạng nội dung.]',
      },
      {
        index: '02',
        label: 'Đồng sáng tạo với công cụ AI',
        placeholder: '[Mô tả quá trình tạo bản nháp, hình ảnh, kịch bản hoặc bố cục hỗ trợ.]',
      },
      {
        index: '03',
        label: 'Biên tập và cá nhân hóa',
        placeholder: '[Ghi chú phần chỉnh sửa của bản thân để đảm bảo tính chính xác và thẩm mỹ.]',
      },
    ],
    showcasePlaceholder:
      '[Khu vực trưng bày sản phẩm chính của Project 05 — chèn ấn phẩm, slide, poster, video ngắn hoặc bộ nội dung đa phương tiện đã thực hiện.]',
    attachments: [
      {
        typeLabel: 'Hình ảnh',
        ratioHint: 'Tỷ lệ 4:3 hoặc 16:9',
        titlePlaceholder: '[Tên ấn phẩm / hình ảnh sáng tạo]',
        descriptionPlaceholder: '[Chú thích ngắn về nội dung sản phẩm.]',
      },
      {
        typeLabel: 'Video',
        ratioHint: 'MP4 / Liên kết',
        titlePlaceholder: '[Tên video / nội dung đa phương tiện]',
        descriptionPlaceholder: '[Chú thích ngắn khi bạn bổ sung video.]',
      },
      {
        typeLabel: 'Tài liệu',
        ratioHint: 'PDF / Kịch bản',
        titlePlaceholder: '[Kịch bản / nhật ký quá trình sáng tạo]',
        descriptionPlaceholder: '[Mô tả ngắn về tài liệu kèm theo.]',
      },
    ],
    toolsPlaceholder: [
      {
        slot: 'Công cụ 01',
        namePlaceholder: '[Tên công cụ AI tạo văn bản / ý tưởng]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 02',
        namePlaceholder: '[Tên công cụ AI tạo hình ảnh / thiết kế]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 03',
        namePlaceholder: '[Tên phần mềm biên tập hoàn thiện]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
    ],
  },
  {
    id: 'project-06',
    number: '06',
    slug: 'project-06',
    path: '/projects/project-06',
    chapterLabel: 'Chương 6',
    shortTitle: 'Sử dụng AI có trách nhiệm',
    title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    cardSummaryPlaceholder:
      'File kết quả bài tập Chương 6 lưu trên Google Docs.',
    resultLink: {
      url: 'https://docs.google.com/document/d/1btsqgeSALqkdH5LP60mRLTuJDdQBjIPOcGSO-Ib5JKo/edit?usp=drivesdk&usp=embed_facebook',
      label: 'Mở tài liệu kết quả',
      sourceLabel: 'Google Docs · docs.google.com',
      description:
        'Tài liệu kết quả bài tập Chương 6 (Sử dụng AI có trách nhiệm trong học tập và nghiên cứu) trên Google Docs.',
    },
    accentColor: '#155E75',
    accentSoftBg: '#EFF6F8',
    accentText: '#164E63',
    imageUrl: '/src/assets/images/project_06_ethics_1797614680353.jpg',
    imageAlt: 'Ảnh minh họa tối giản cho Chương 6: viên đá xám cân bằng trên thanh kim loại xanh xám trầm',
    objectivePlaceholder:
      '[Điền mục tiêu của bài tập Chương 6 tại đây: ví dụ nhận thức về liêm chính học thuật, bảo mật thông tin, kiểm chứng nội dung và minh bạch khi sử dụng AI.]',
    processSteps: [
      {
        index: '01',
        label: 'Phân tích tình huống và nguyên tắc',
        placeholder: '[Ghi chú bối cảnh, rủi ro tiềm ẩn hoặc các nguyên tắc đạo đức AI cần xem xét.]',
      },
      {
        index: '02',
        label: 'Đánh giá và đề xuất giải pháp',
        placeholder: '[Mô tả góc nhìn phân tích và hướng xử lý có trách nhiệm trong học tập.]',
      },
      {
        index: '03',
        label: 'Hoàn thiện cam kết và tài liệu',
        placeholder: '[Ghi chú cách trích dẫn việc sử dụng AI và quy tắc cá nhân rút ra.]',
      },
    ],
    showcasePlaceholder:
      '[Khu vực trưng bày sản phẩm chính của Project 06 — chèn infographic quy tắc sử dụng AI, bài phân tích tình huống hoặc bản tuyên bố liêm chính học thuật.]',
    attachments: [
      {
        typeLabel: 'Hình ảnh',
        ratioHint: 'Tỷ lệ 16:9',
        titlePlaceholder: '[Tên ảnh infographic / sơ đồ nguyên tắc]',
        descriptionPlaceholder: '[Chú thích ngắn cho hình ảnh minh họa.]',
      },
      {
        typeLabel: 'Video',
        ratioHint: 'MP4 / Liên kết',
        titlePlaceholder: '[Tên video thảo luận / trình bày quan điểm]',
        descriptionPlaceholder: '[Chú thích ngắn khi bạn cập nhật liên kết.]',
      },
      {
        typeLabel: 'Tài liệu',
        ratioHint: 'PDF / DOCX',
        titlePlaceholder: '[Bài phân tích / bộ quy tắc cá nhân]',
        descriptionPlaceholder: '[Mô tả ngắn về tài liệu đính kèm.]',
      },
    ],
    toolsPlaceholder: [
      {
        slot: 'Công cụ 01',
        namePlaceholder: '[Tên nguồn tài liệu hướng dẫn / chính sách]',
        rolePlaceholder: '[Tài liệu tham khảo cho bài tập]',
      },
      {
        slot: 'Công cụ 02',
        namePlaceholder: '[Tên công cụ kiểm tra / đối chiếu thông tin]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
      {
        slot: 'Công cụ 03',
        namePlaceholder: '[Tên công cụ trình bày sản phẩm]',
        rolePlaceholder: '[Vai trò sử dụng trong bài tập]',
      },
    ],
  },
];

export function getProjectByIndex(index: number): ProjectItem {
  const normalized = (index + PROJECTS.length) % PROJECTS.length;
  return PROJECTS[normalized];
}
