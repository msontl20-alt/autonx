export const competenciesGood = [
  "Em có ý thức tự giác cao trong học tập, trao đổi ý kiến cùng bạn rất tốt.",
  "Em biết cách nêu câu hỏi và tự trả lời, thể hiện sự hòa đồng với bạn bè.",
  "Em biết vận dụng kiến thức đã học vào cuộc sống, diễn đạt rõ ràng, dễ hiểu.",
  "Em tự tin trong giải quyết nhiệm vụ được giao, biết chia sẻ với bạn.",
  "Em có khả năng tổ chức làm việc theo nhóm tốt, biết lắng nghe ý kiến.",
  "Em phối hợp tốt với các bạn, có khả năng tự điều khiển hoạt động nhóm.",
  "Em vận dụng tốt những điều đã học để giải quyết nhiệm vụ học tập sáng tạo.",
  "Em chủ động thu thập thông tin và nhận ra những tình huống vấn đề đơn giản.",
  "Em biết trình bày ý kiến cá nhân và tôn trọng ý kiến của các bạn khác.",
  "Em có khả năng tự thực hiện các nhiệm vụ học tập một cách chủ động.",
  "Em biết cách liên hệ kiến thức cũ vào bài mới rất linh hoạt.",
  "Em thể hiện khả năng quan sát tinh tường và đưa ra nhận xét chính xác."
];

export const competenciesFair = [
  "Em biết tự thực hiện các nhiệm vụ học tập, biết hợp tác nhóm.",
  "Em bước đầu biết tự học, biết tìm kiếm sự trợ giúp của thầy cô, bạn bè.",
  "Em biết giao tiếp, hợp tác với bạn, có ý thức xây dựng bài mới.",
  "Em có khả năng báo cáo kết quả làm việc của nhóm với giáo viên.",
  "Em tự giác thực hiện nhiệm vụ học, biết lắng nghe người khác.",
  "Em tham gia đầy đủ các hoạt động học tập, tuy nhiên cần mạnh dạn hơn."
];

export const competenciesPoor = [
  "Em cần có ý thức tự giác hơn trong học tập và mạnh dạn giao tiếp.",
  "Em chưa mạnh dạn trong giao tiếp, hợp tác, cần tích cực trao đổi ý kiến.",
  "Em nên tự giác hơn trong việc học, cần tích cực hợp tác với nhóm.",
  "Khả năng tự giải quyết các vấn đề em còn cần nhiều sự trợ giúp.",
  "Em cần mạnh dạn, tự tin hơn khi phát biểu ý kiến trước lớp.",
  "Em còn thụ động trong các hoạt động nhóm, cần nỗ lực nhiều hơn."
];

export const qualitiesGood = [
  "Em tôn trọng và quý mến thầy cô, bạn bè, có tấm lòng nhân ái.",
  "Em tự giác, tích cực tham gia các hoạt động tập thể của lớp, trường.",
  "Em có ý thức tự giác cao, trung thực trong học tập, biết bảo vệ của công.",
  "Em tự tin trong học tập, trung thực, đoàn kết và yêu quý bạn bè.",
  "Em chăm, ngoan, lễ phép, chấp hành rất tốt nội quy lớp học.",
  "Em có tính trung thực cao, biết giữ lời hứa và sẵn sàng giúp đỡ bạn bè.",
  "Em yêu thương gia đình, kính trọng thầy cô và hoà đồng với tập thể.",
  "Em có ý thức bảo vệ môi trường, yêu thiên nhiên và vật nuôi quanh mình.",
  "Em tích cực giúp đỡ mọi người, cư xử chân thành và trung thực.",
  "Em luôn giữ gìn sách vở và đồ dùng học tập sạch đẹp, cẩn thận.",
  "Em biết tôn trọng sự khác biệt của các bạn, sống chan hòa và bao dung.",
  "Em thể hiện sự kiên trì, bền bỉ khi đối mặt với các nhiệm vụ khó."
];

export const qualitiesFair = [
  "Em biết giúp đỡ bạn khó khăn, vâng lời thầy cô, yêu quý bạn bè.",
  "Em có ý thức giữ trật tự, không làm việc riêng trong giờ học.",
  "Em đi học đều và đúng giờ, có ý thức trong học tập.",
  "Em trung thực trong mọi hoạt động, biết nhận lỗi khi làm sai.",
  "Em có ý thức bảo vệ của công, giữ gìn và bảo vệ môi trường.",
  "Em có ý thức thực hiện tốt nề nếp, nội quy trường lớp."
];

export const qualitiesPoor = [
  "Em cần tự giác hơn trong học tập, tích cực tham gia giữ vệ sinh lớp học.",
  "Em nên cởi mở và đoàn kết cùng bạn bè nhiều hơn.",
  "Em cần chú ý chấp hành nội quy lớp học và tập trung nghe giảng.",
  "Em nên tích cực tham gia các hoạt động trường lớp hơn nữa.",
  "Em cần rèn luyện tính trung thực và mạnh dạn nhận lỗi khi mắc sai sót."
];

// Định nghĩa theo Thông tư 27/2020: HT Tốt (Excellent), Hoàn thành (Good/Fair), Chưa HT (Poor)
export const ALL_SUBJECTS_BANK: Record<string, Record<string, Record<string, string[]>>> = {
  "Toán": {
    "1": {
      excellent: [
        "Nắm vững các số đến 100. Thực hiện phép cộng, trừ rất nhanh và chính xác.",
        "Thông minh, nhanh nhẹn, biết phân tích mô hình tách - gộp số chính xác.",
        "Nhận diện tốt các hình phẳng, có tư duy logic tốt, trình bày bài sạch đẹp.",
        "Vận dụng tốt các kiến thức toán học để giải quyết các tình huống thực tế.",
        "Tính toán chính xác, nắm chắc cấu tạo số, thông minh trong giải toán.",
        "Nhạy bén với các con số, thực hiện các phép tính nhẩm rất nhanh."
      ],
      good: [
        "Biết cộng, trừ trong phạm vi 100. Viết số rõ ràng, nắm được các kiến thức cơ bản.",
        "Nhận diện mặt số tốt, hoàn thành đầy đủ các bài tập theo yêu cầu.",
        "Biết so sánh các số và nhận dạng đúng các hình khối cơ bản."
      ],
      fair: [
        "Làm đúng các phép tính cơ bản nhưng tốc độ chưa nhanh, cần rèn luyện thêm.",
        "Nắm được kiến thức môn học, cần chú ý rèn kĩ năng đặt tính cho thẳng cột.",
        "Biết cách làm bài nhưng đôi khi còn nhầm lẫn số 6 và số 9, cần cẩn thận hơn."
      ],
      poor: [
        "Chưa nắm vững mặt số và bảng cộng trừ, cần được phụ huynh hỗ trợ thêm.",
        "Kĩ năng tính toán còn hạn chế, hay nhầm dấu, cần nỗ lực nhiều hơn.",
        "Tiếp thu bài chậm, nhận diện hình hình học còn lúng túng."
      ]
    },
    // ... structures for other grades remain similar but mapped to TT27 logic
    "2": {
      excellent: [
        "Thực hiện thành thạo phép cộng, trừ có nhớ. Thuộc lòng bảng nhân, chia 2 và 5.",
        "Giải toán có lời văn rất tốt, biết trình bày bài khoa học và sạch sẽ.",
        "Biết xem đồng hồ chính xác, nắm vững các đơn vị đo độ dài, khối lượng."
      ],
      good: [
        "Nắm vững kiến thức cơ bản, làm bài cẩn thận, biết thực hiện tính toán đầy đủ.",
        "Thực hiện tốt các yêu cầu của giáo viên, biết vận dụng công thức vào bài tập."
      ],
      fair: [
        "Biết thực hiện phép tính nhưng giải toán có lời văn còn lúng túng.",
        "Cần học kĩ lại bảng cửu chương để tính toán nhanh và chính xác hơn.",
        "Nắm được nội dung môn học nhưng trình bày đôi khi còn chưa rõ ràng."
      ],
      poor: [
        "Cần ôn tập kỹ bảng nhân, chia. Kỹ năng cộng trừ có nhớ còn sai sót nhiều.",
        "Giải toán có lời văn chưa đạt, cần sự kèm cặp nhiều hơn từ giáo viên."
      ]
    },
    "3": {
      excellent: [
        "Tính toán nhanh, chính xác các số trong phạm vi 100 000. Nắm vững bảng nhân, chia.",
        "Hiểu và giải đúng các bài toán rút về đơn vị, tính giá trị biểu thức rất tốt.",
        "Nhận diện và tính chu vi, diện tích các hình thành thạo, tư duy logic sắc bén."
      ],
      good: [
        "Nắm chắc các quy tắc tính toán. Làm bài đầy đủ, chính xác, sạch đẹp.",
        "Biết vận dụng kiến thức vào giải bài tập, đạt kết quả tốt trong các kì kiểm tra."
      ],
      fair: [
        "Các bài toán cơ bản nhưng kĩ năng tính nhẩm còn chậm.",
        "Cần chú ý hơn khi thực hiện phép nhân, chia cho số có một chữ số.",
        "Biết cách làm bài nhưng đôi khi còn thiếu cẩn thận trong khâu tính toán."
      ],
      poor: [
        "Quên bảng cửu chương, kĩ năng chia cho số có một chữ số còn rất lúng túng.",
        "Cần rèn luyện thêm kĩ năng tính toán và giải toán có lời văn cơ bản."
      ]
    },
    "4": {
      excellent: [
        "Nắm vững tính chất của các số tự nhiên. Thực hiện phép tính với phân số rất tốt.",
        "Giải quyết nhanh các bài toán về trung bình cộng, tìm hai số khi biết tổng và hiệu.",
        "Có tư duy tốt về hình học, tính diện tích hình bình hành, hình thoi chính xác."
      ],
      good: [
        "Nắm vững các bước thực hiện phép tính với số nhiều chữ số.",
        "Biết so sánh và thực hiện các phép tính với phân số đạt yêu cầu cao."
      ],
      fair: [
        "Nắm được kiến thức trọng tâm nhưng thực hiện phép tính chia còn chậm.",
        "Cần rèn thêm kĩ năng giải toán có lời văn và trình bày lời giải mạch lạc hơn."
      ],
      poor: [
        "Chưa nắm vững quy tắc quy đồng mẫu số, tính toán với phân số còn sai nhiều.",
        "Cần ôn tập kĩ nội dung phép nhân, phép chia số có nhiều chữ số."
      ]
    },
    "5": {
      excellent: [
        "Sử dụng thành thạo số thập phân, nắm vững các công thức tính diện tích, thể tích.",
        "Giải toán về tỉ số phần trăm và chuyển động đều rất sáng tạo, chính xác.",
        "Có kỹ năng tự học cao, tìm ra nhiều cách giải hay cho các bài toán phức tạp."
      ],
      good: [
        "Biết tính toán với số thập phân thành thạo. Nắm vững kiến thức về hình học.",
        "Biết vận dụng vào các bài toán thực hành."
      ],
      fair: [
        "Nắm được các công thức nhưng vận dụng vào bài tập còn hay nhầm lẫn dấu phẩy.",
        "Giải toán chuyển động đều cần chú ý hơn về đơn vị đo thời gian và vận tốc."
      ],
      poor: [
        "Chưa nắm chắc các phép tính với số thập phân, cần rèn luyện tích cực hơn.",
        "Lúng túng khi giải toán tỉ số phần trăm, cần sự giúp đỡ sát sao từ giáo viên."
      ]
    },
    "general": {
      excellent: ["Nắm vững kiến thức, kĩ năng giải toán thành thạo.", "Thông minh, tính toán nhanh nhẹn, chính xác."],
      good: ["Tính toán cẩn thận.", "Nắm vững các phép tính cơ bản và biết ứng dụng."],
      fair: ["Các dạng toán cơ bản nhưng còn chậm.", "Biết làm tính nhưng cần trình bày cẩn thận hơn."],
      poor: ["Cần ôn luyện nhiều hơn các kĩ năng tính toán cơ bản.", "Còn lúng túng khi giải toán có lời văn."]
    }
  },
  "Tiếng Việt": {
    "1": {
      excellent: [
        "Đọc trôi chảy, diễn cảm. Viết chữ đúng mẫu, trình bày bài sạch đẹp, rõ ràng.",
        "Vốn từ phong phú, trả lời câu hỏi to, rõ ràng, diễn đạt ý tốt.",
        "Nắm vững quy tắc chính tả, viết bài chính tả ít sai lỗi, đáng khen.",
        "Đọc to, rõ, rành mạch. Có vốn từ phong phú, diễn đạt gãy gọn.",
        "Viết chữ đều nét, đúng độ cao, trình bày vở sạch đẹp, cẩn thận."
      ],
      good: [
        "Đọc bài lưu loát với tốc độ đạt yêu cầu. Chữ viết rõ ràng, đúng độ cao.",
        "Nắm được nội dung bài đọc, biết đặt câu với các từ ngữ đã học."
      ],
      fair: [
        "Đọc đúng nhưng còn đánh vần ở một số từ khó, cần luyện đọc nhiều hơn.",
        "Chữ viết đôi khi còn sai khoảng cách giữa các chữ, cần chú ý nắn nót hơn."
      ],
      poor: [
        "Đọc chậm, chưa nhớ hết các vần đã học. Chữ viết còn sai lỗi chính tả nhiều.",
        "Cần rèn luyện thêm kĩ năng nghe - viết và đọc trơn các câu dài."
      ]
    },
    "2": {
      excellent: [
        "Đọc diễn cảm tốt, hiểu sâu nội dung bài. Viết đoạn văn có hình ảnh sinh động.",
        "Chữ viết đẹp, trình bày bài khoa học. Sử dụng từ ngữ linh hoạt, sáng tạo.",
        "Biết đặt câu kiểu Ai là gì? Ai làm gì? rất tốt và tự nhiên."
      ],
      good: [
        "Kĩ năng đọc - hiểu tốt. Viết được đoạn văn ngắn theo gợi ý rõ ràng, đủ ý.",
        "Nắm chắc các quy tắc dùng từ đặt câu cơ bản trong chương trình."
      ],
      fair: [
        "Đọc bài to, rõ ràng nhưng viết văn còn lặp từ, ý văn chưa phong phú.",
        "Cần chú ý cách ngắt nghỉ hơi đúng dấu câu khi đọc các văn bản dài."
      ],
      poor: [
        "Đọc còn ngập ngừng, kĩ năng viết chính tả và làm văn còn hạn chế.",
        "Cần tăng cường đọc sách báo để mở rộng vốn từ và rèn kĩ năng diễn đạt."
      ]
    },
    "3": {
      excellent: [
        "Đọc văn bản trôi chảy, diễn cảm. Viết bài tập làm văn giàu cảm xúc, mạch lạc.",
        "Nắm vững kiến thức về từ và câu. Chữ viết sạch đẹp, đúng quy định.",
        "Có khả năng tóm tắt nội dung bài học và phát biểu ý kiến rất tự tin."
      ],
      good: [
        "Tiếp thu bài nhanh, đọc rõ ràng, viết chính tả ít sai lỗi.",
        "Biết dùng từ đặt câu phù hợp, hoàn thành tốt các bài tập trong SGK."
      ],
      fair: [
        "Đọc đúng nhưng giọng đọc còn đều đều, cần rèn luyện đọc diễn cảm thêm.",
        "Bài viết văn còn sơ sài, cần tập trung quan sát để có thêm ý hay."
      ],
      poor: [
        "Kỹ năng đọc hiểu văn bản còn yếu, chưa trả lời đúng trọng tâm câu hỏi.",
        "Viết chính tả còn sai nhiều lỗi phổ thông, cần rèn luyện thêm chữ viết."
      ]
    },
    "4": {
      excellent: [
        "Đọc diễn cảm các bài văn, bài thơ. Viết đoạn văn nghị luận/miêu tả rất sắc sảo.",
        "Vốn từ ngữ phong phú, biết sử dụng biện pháp nhân hóa, so sánh sinh động.",
        "Chữ viết đẹp, trình bày bài khoa học, luôn hoàn thành xuất sắc các yêu cầu."
      ],
      good: [
        "Đọc bài lưu loát, chữ viết rõ ràng, nắm được các kiến thức về từ và câu.",
        "Biết lập dàn ý và viết bài văn miêu tả đầy đủ các phần, ý văn rõ ràng."
      ],
      fair: [
        "Tốc độ đọc - viết đạt yêu cầu nhưng cần chú ý hơn về luật chính tả.",
        "Bài văn miêu tả còn lúng túng trong cách dùng từ, cần rèn luyện thêm."
      ],
      poor: [
        "Đọc còn chậm, hay ngắt quãng. Viết văn lủng củng, thiếu logic.",
        "Cần nỗ lực nhiều hơn trong việc học từ vựng và luyện viết đoạn văn."
      ]
    },
    "5": {
      excellent: [
        "Đọc diễn cảm, thể hiện được hồn của tác phẩm. Bài văn giàu sức biểu cảm.",
        "Sử dụng tiếng Việt linh hoạt, hiệu quả. Có khiếu văn chương, đáng phát huy.",
        "Nắm vững các loại câu và thành phần câu. Trình bày bài viết rất chỉn chu."
      ],
      good: [
        "Kỹ năng đọc, viết thành thạo. Biết cách viết bài văn miêu tả sinh động.",
        "Nắm chắc các kiến thức về liên kết câu, từ đồng nghĩa, trái nghĩa."
      ],
      fair: [
        "Diễn đạt đôi khi còn chưa mạch lạc, cần chú ý cách dùng từ nối trong văn.",
        "Hoàn thành nội dung môn học, cần rèn luyện thêm kĩ năng cảm thụ văn học."
      ],
      poor: [
        "Chữ viết cẩu thả, sai nhiều lỗi chính tả. Kỹ năng làm văn rất hạn chế.",
        "Cần tập trung nghe giảng và tích cực đọc sách để cải thiện khả năng ngôn ngữ."
      ]
    },
    "general": {
      excellent: ["Kĩ năng đọc - hiểu và viết rất xuất sắc.", "Đọc trôi chảy, diễn cảm, viết văn sáng tạo."],
      good: ["Đọc viết khá thành thạo, chữ viết tương đối sạch đẹp."],
      fair: ["Biết đọc và viết cơ bản nhưng cần luyện thêm tốc độ."],
      poor: ["Mắc nhiều lỗi chính tả, đọc còn chậm và đánh vần."]
    }
  },
  "Tin học": {
    "general": {
      excellent: ["Em thao tác tốt với chuột và bàn phím, thực hiện nhanh, chính xác.", "Hoàn thành xuất sắc các yêu cầu bài thực hành trên máy."],
      good: ["Có kỹ năng sử dụng máy tính cơ bản khá tốt.", "Thực hành đầy đủ yêu cầu, nắm bắt các phần mềm học tập."],
      fair: ["Đã làm quen được máy tính nhưng thao tác còn chậm.", "Cần luyện thêm tốc độ đánh máy và sử dụng chuột."],
      poor: ["Kĩ năng thực hành trên máy tính còn rất hạn chế."]
    }
  },
  "Đạo đức": {
    "general": {
      excellent: ["Nhận biết được hành vi đạo đức đúng, vận dụng tốt vào thực tiễn.", "Hăng hái phát biểu, tự giác thực hiện những hành động tốt.", "Có hành vi ứng xử phù hợp hoàn cảnh, thực hiện tốt nội quy."],
      good: ["Hiểu được cách thức thể hiện những hành vi đạo đức đã học.", "Nêu tình huống và giải quyết theo nội dung bài học khá tốt.", "Nhận biết được hành vi đúng sai và biết điều chỉnh thái độ."],
      fair: ["Kiến thức môn học, cần mạnh dạn hơn khi đưa ra cách xử lí.", "Nhận biết được hành vi chưa đúng nhưng đôi lúc chưa biết cách tự sửa."],
      poor: ["Chưa áp dụng tốt các hành vi đạo đức đã học.", "Cần rèn luyện nhiều hơn các hành vi, ứng xử đúng mực trong cuộc sống."]
    }
  },
  "Tự nhiên và Xã hội": {
    "general": {
      excellent: ["Nắm được nội dung bài học và vận dụng xuất sắc vào thực tiễn.", "Có vốn hiểu biết về tự nhiên tốt, quan sát và suy luận giỏi.", "Tự giác tham gia và thực hiện tốt các hoạt động học tập khám phá."],
      good: ["Biết phối hợp với các bạn trong nhóm để hoàn thành nhiệm vụ.", "Nhận biết tốt thế giới xung quanh, hoàn thành đầy đủ bài học.", "Chăm học bài, thích tìm hiểu kiến thức khoa học, tự nhiên."],
      fair: ["Môn học, cần tập trung quan sát thực tế hơn.", "Nắm được kiến thức cơ bản nhưng cần mạnh dạn hơn khi phát biểu."],
      poor: ["Vốn hiểu biết về tự nhiên còn hạn chế, ít tham gia hoạt động.", "Chưa nắm vững các kiến thức tự nhiên xã hội cơ bản."]
    }
  },
  "Khoa học": {
    "general": {
      excellent: ["Hiểu bài, khám phá và vận dụng tốt kiến thức Khoa học vào cuộc sống.", "Chủ động nắm bắt và ghi nhớ kiến thức khoa học tự nhiên rất tốt."],
      good: ["Nắm vững kiến thức khoa học đã học và biết liên hệ thực tế.", "Chăm học, hoàn thành nội dung các bài tìm hiểu khoa học."],
      fair: ["Nội dung môn học, cần tích cực quan sát hiện tượng thực tế hơn."],
      poor: ["Chưa hoàn thành kiến thức kỹ năng môn Khoa học."]
    }
  },
  "Lịch sử và Địa lí": {
    "general": {
      excellent: ["Nắm vững kiến thức lịch sử, địa lí, biết vận dụng vào thực tiễn tuyệt vời.", "Tiếp thu nhanh, ghi nhớ các sự kiện và đặc điểm địa lí rất tốt."],
      good: ["Biết liên hệ kiến thức Lịch sử - Địa lí vào đời sống.", "Nắm vững kiến thức cơ bản và hoàn thành bài học."],
      fair: ["Nắm được kiến thức cơ bản nhưng cần tích cực chủ động hơn.", "Môn học, cần học kỹ hơn các mốc lịch sử, sự kiện."],
      poor: ["Chưa hoàn thành kiến thức kĩ năng môn Lịch sử - Địa lí."]
    }
  },
  "Công nghệ": {
    "general": {
      excellent: ["Nắm vững kiến thức Công nghệ, vận dụng linh hoạt vào thực hành.", "Tích cực, chủ động tiếp thu bài, thao tác thủ công, kỹ thuật khéo léo."],
      good: ["Biết vận dụng bài học công nghệ, kỹ thuật vào thực tiễn.", "Hoàn thành các sản phẩm thực hành theo yêu cầu."],
      fair: ["Nội dung chương trình môn Công nghệ.", "Cần tích cực thực hành và chủ động hơn trong học tập."],
      poor: ["Chưa hoàn thành kiến thức kĩ năng thực hành môn Công nghệ."]
    }
  },
  "Hoạt động trải nghiệm": {
    "general": {
      excellent: ["Tự tin khi tham gia hoạt động tập thể, vận dụng tốt kỹ năng xử lý tình huống.", "Biết chia sẻ, khám phá bản thân và môi trường xung quanh xuất sắc."],
      good: ["Tham gia thảo luận tích cực, nhiệt tình, đoàn kết với bạn bè.", "Nhận biết được những việc nên và không nên làm, hoàn thành nhiệm vụ."],
      fair: ["Nội dung môn học, cần mạnh dạn hơn khi giao tiếp.", "Cần tự tin hơn khi tham gia các hoạt động tập thể."],
      poor: ["Chưa mạnh dạn, chưa biết tự chăm sóc bản thân và xử lý tình huống.", "Cần tích cực tham gia các hoạt động trường lớp hơn."]
    }
  },
  "Âm nhạc": {
    "general": {
      excellent: ["Hát hay, biểu diễn tự nhiên, đúng giai điệu và cảm thụ âm nhạc tốt.", "Thuộc lời ca, tự tin kết hợp vận động phụ hoạ cho bài hát rất sinh động."],
      good: ["Thuộc lời, hát đúng giai điệu bài hát, biết gõ đệm nhịp nhàng.", "Hát to rõ lời, hoàn thành các nội dung âm nhạc trong tháng."],
      fair: ["Biết hát theo giai điệu, cần mạnh dạn hơn khi kết hợp phụ họa.", "Thuộc bài hát cơ bản nhưng cần chú ý biểu diễn tự nhiên hơn."],
      poor: ["Chưa thuộc lời bài hát, hát chưa đúng giai điệu.", "Nhút nhát, chưa tích cực tham gia các hoạt động âm nhạc."]
    }
  },
  "Mĩ thuật": {
    "general": {
      excellent: ["Khéo tay, luôn hoàn thành bài vẽ/sản phẩm nhanh, đẹp, có sáng tạo.", "Biết chọn lọc màu sắc hài hoà, có mắt thẩm mỹ tốt, thể hiện ý tưởng xuất sắc."],
      good: ["Sản phẩm đúng yêu cầu, biết mô tả hình ảnh, màu sắc đẹp.", "Nắm được cách thực hành và vận dụng tạo sản phẩm đạt chất lượng tốt."],
      fair: ["Bài tập mĩ thuật cơ bản, cần tô màu đều nét hơn.", "Sản phẩm đạt yêu cầu nhưng cần thêm sự sáng tạo và cẩn thận."],
      poor: ["Chưa hoàn thành sản phẩm mĩ thuật, nét vẽ còn lúng túng.", "Chưa có ý thức chuẩn bị đồ dùng học tập vẽ."]
    }
  },
  "Giáo dục thể chất": {
    "general": {
      excellent: ["Hoàn thành xuất sắc bài thể dục, tham gia tích cực, nhiệt tình các trò chơi.", "Lượng vận động đảm bảo, tác phong nhanh nhẹn, khỏe mạnh."],
      good: ["Có ý thức rèn luyện tốt, tham gia đầy đủ các hoạt động vận động.", "Biết tự giác tập luyện, chơi trò chơi tích cực và đúng luật."],
      fair: ["Thực hiện được cơ bản các động tác, cần cố gắng nhanh nhẹn hơn.", "Có tham gia vận động nhưng đôi khi chưa thực sự chú ý tư thế."],
      poor: ["Chưa hoàn thành động tác thể dục, cần tự giác rèn luyện nhiều hơn.", "Chưa tích cực tham gia các trò chơi vận động tập thể."]
    }
  },
  "Tiếng Anh": {
    "general": {
      excellent: ["Sử dụng Tiếng Anh hiệu quả, nghe và phản hồi cực tốt trong giao tiếp.", "Nắm vững kiến thức, tự tin nói các cụm từ/câu đơn giản lưu loát."],
      good: ["Nắm vững kiến thức Tiếng Anh, giao tiếp tốt trong ngữ cảnh quen thuộc.", "Thể hiện sự hứng thú, hoàn thành các bài nghe và nói Tiếng Anh."],
      fair: ["Nắm được kiến thức Tiếng Anh cơ bản, có thể giao tiếp ở mức đơn giản.", "Hoàn thành đầy đủ bài tập Tiếng Anh nhưng cần rèn thêm kỹ năng nghe."],
      poor: ["Gặp nhiều khó khăn trong việc tiếp thu từ vựng và giao tiếp Tiếng Anh.", "Chưa thể hiện được kiến thức và kỹ năng Tiếng Anh cơ bản."]
    }
  }
};
