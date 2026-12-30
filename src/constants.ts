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
        "Biết so sánh các số và nhận dạng đúng các hình khối cơ bản.",
        "Hiểu bài nhanh, đặt tính và tính đúng các phép cộng, trừ không nhớ.",
        "Trình bày bài tương đối sạch đẹp, có ý thức hoàn thành tốt nhiệm vụ học tập.",
        "Biết xem lịch, đọc giờ đúng và vận dụng làm bài tập khá tốt."
      ],
      fair: [
        "Làm đúng các phép tính cơ bản nhưng tốc độ chưa nhanh, cần rèn luyện thêm.",
        "Nắm được kiến thức môn học, cần chú ý rèn kĩ năng đặt tính cho thẳng cột.",
        "Biết cách làm bài nhưng đôi khi còn nhầm lẫn số 6 và số 9, cần cẩn thận hơn.",
        "Hoàn thành bài tập theo hướng dẫn, cần luyện thêm tính nhẩm cho thành thạo.",
        "Nhận biết được hình phẳng cơ bản, cần chú ý đọc kĩ yêu cầu trước khi làm bài.",
        "Thực hiện được phép cộng, trừ đơn giản nhưng còn chậm, cần ôn tập thêm ở nhà."
      ],
      poor: [
        "Chưa nắm vững mặt số và bảng cộng trừ, cần được phụ huynh hỗ trợ thêm.",
        "Kĩ năng tính toán còn hạn chế, hay nhầm dấu, cần nỗ lực nhiều hơn.",
        "Tiếp thu bài chậm, nhận diện hình hình học còn lúng túng.",
        "Chưa thành thạo so sánh số trong phạm vi 100, cần rèn thêm mỗi ngày.",
        "Viết số đôi khi còn ngược hoặc lệch hàng, cần luyện viết và đếm số thường xuyên.",
        "Cần tập trung hơn trong giờ học và nhận sự kèm cặp sát sao từ thầy cô, gia đình."
      ]
    },
    "2": {
      excellent: [
        "Thực hiện thành thạo phép cộng, trừ có nhớ. Thuộc lòng bảng nhân, chia 2 và 5.",
        "Giải toán có lời văn rất tốt, biết trình bày bài khoa học và sạch sẽ.",
        "Biết xem đồng hồ chính xác, nắm vững các đơn vị đo độ dài, khối lượng.",
        "Tư duy toán học nhanh nhạy, tính nhẩm chính xác và trình bày bài rất đẹp.",
        "Chủ động tìm cách giải đúng cho các bài toán vận dụng, đáng khen ngợi.",
        "Nắm chắc kiến thức trọng tâm, luôn hoàn thành xuất sắc bài tập trên lớp."
      ],
      good: [
        "Nắm vững kiến thức cơ bản, làm bài cẩn thận, biết thực hiện tính toán đầy đủ.",
        "Thực hiện tốt các yêu cầu của giáo viên, biết vận dụng công thức vào bài tập.",
        "Biết giải các bài toán có lời văn đơn giản và trình bày rõ ràng.",
        "Nhớ tốt bảng nhân, chia 2 và 5; thực hiện phép tính cộng, trừ có nhớ khá chính xác.",
        "Hiểu bài và biết cách xem đồng hồ, đo độ dài đúng yêu cầu.",
        "Có ý thức tự giác làm bài tập, chữ số viết rõ nét và sạch sẽ."
      ],
      fair: [
        "Biết thực hiện phép tính nhưng giải toán có lời văn còn lúng túng.",
        "Cần học kĩ lại bảng cửu chương để tính toán nhanh và chính xác hơn.",
        "Nắm được nội dung môn học nhưng trình bày đôi khi còn chưa rõ ràng.",
        "Làm đúng các bài tập cơ bản nhưng còn hay quên nhớ khi cộng, trừ có nhớ.",
        "Cần chú ý đọc kĩ đề bài và ghi đúng đơn vị đo trong câu trả lời.",
        "Biết xem giờ đúng nhưng còn lúng túng khi xem giờ lẻ, cần luyện tập thêm."
      ],
      poor: [
        "Cần ôn tập kỹ bảng nhân, chia. Kỹ năng cộng trừ có nhớ còn sai sót nhiều.",
        "Giải toán có lời văn chưa đạt, cần sự kèm cặp nhiều hơn từ giáo viên.",
        "Chưa nắm vững cách đặt tính thẳng hàng, dễ nhầm lẫn khi tính toán.",
        "Tiếp thu kiến thức còn chậm, cần sự hỗ trợ ôn luyện thêm tại nhà.",
        "Còn lúng túng khi nhận diện các đơn vị đo độ dài và khối lượng cơ bản.",
        "Cần tập trung nghe giảng hơn và rèn luyện thường xuyên các phép tính cơ bản."
      ]
    },
    "3": {
      excellent: [
        "Tính toán nhanh, chính xác các số trong phạm vi 100 000. Nắm vững bảng nhân, chia.",
        "Hiểu và giải đúng các bài toán rút về đơn vị, tính giá trị biểu thức rất tốt.",
        "Nhận diện và tính chu vi, diện tích các hình thành thạo, tư duy logic sắc bén.",
        "Thông minh, linh hoạt khi giải các bài toán có nhiều bước tính.",
        "Trình bày bài giải khoa học, lời giải ngắn gọn, chính xác và sạch đẹp.",
        "Luôn hoàn thành nhanh và chính xác các bài tập nâng cao, rất đáng khen."
      ],
      good: [
        "Nắm chắc các quy tắc tính toán. Làm bài đầy đủ, chính xác, sạch đẹp.",
        "Biết vận dụng kiến thức vào giải bài tập, đạt kết quả tốt trong các kì kiểm tra.",
        "Thuộc tốt bảng nhân, chia và tính đúng giá trị biểu thức cơ bản.",
        "Biết cách tính chu vi, diện tích hình chữ nhật và hình vuông đúng yêu cầu.",
        "Giải được các bài toán có lời văn quen thuộc, trình bày tương đối mạch lạc.",
        "Có ý thức học tập nghiêm túc, biết kiểm tra lại bài sau khi làm xong."
      ],
      fair: [
        "Làm được các bài toán cơ bản nhưng kĩ năng tính nhẩm còn chậm.",
        "Cần chú ý hơn khi thực hiện phép nhân, chia cho số có một chữ số.",
        "Biết cách làm bài nhưng đôi khi còn thiếu cẩn thận trong khâu tính toán.",
        "Cần ôn lại thứ tự thực hiện các phép tính trong biểu thức để tránh nhầm lẫn.",
        "Giải toán hai bước tính còn lúng túng, cần đọc kĩ và tóm tắt đề bài trước khi giải.",
        "Nắm được công thức tính chu vi, diện tích nhưng còn nhầm đơn vị đo."
      ],
      poor: [
        "Quên bảng cửu chương, kĩ năng chia cho số có một chữ số còn rất lúng túng.",
        "Cần rèn luyện thêm kĩ năng tính toán và giải toán có lời văn cơ bản.",
        "Chưa nắm vững cách đặt tính nhân, chia với số có nhiều chữ số.",
        "Gặp khó khăn khi tính giá trị biểu thức và giải toán rút về đơn vị.",
        "Cần ôn tập lại kiến thức cơ bản thường xuyên với sự hỗ trợ của giáo viên và gia đình.",
        "Tính toán còn sai sót nhiều, cần rèn tính cẩn thận và tập trung hơn trong giờ học."
      ]
    },
    "4": {
      excellent: [
        "Nắm vững tính chất của các số tự nhiên. Thực hiện phép tính với phân số rất tốt.",
        "Giải quyết nhanh các bài toán về trung bình cộng, tìm hai số khi biết tổng và hiệu.",
        "Có tư duy tốt về hình học, tính diện tích hình bình hành, hình thoi chính xác.",
        "Tính toán nhanh, chính xác các phép tính với số nhiều chữ số, trình bày khoa học.",
        "Biết tìm nhiều cách giải hay cho bài toán có lời văn, rất sáng tạo.",
        "Luôn chủ động ôn tập và hoàn thành xuất sắc mọi nhiệm vụ học tập môn Toán."
      ],
      good: [
        "Nắm vững các bước thực hiện phép tính với số nhiều chữ số.",
        "Biết so sánh và thực hiện các phép tính với phân số đạt yêu cầu cao.",
        "Giải đúng các bài toán trung bình cộng và tìm hai số khi biết tổng, hiệu.",
        "Nhận biết đúng các hình học đã học và biết áp dụng công thức tính diện tích.",
        "Làm bài đầy đủ, cẩn thận, trình bày sạch đẹp và rõ ràng.",
        "Có ý thức tự học tốt, hiểu bài nhanh và vận dụng khá linh hoạt."
      ],
      fair: [
        "Nắm được kiến thức trọng tâm nhưng thực hiện phép tính chia còn chậm.",
        "Cần rèn thêm kĩ năng giải toán có lời văn và trình bày lời giải mạch lạc hơn.",
        "Biết quy đồng mẫu số nhưng đôi khi còn nhầm lẫn khi cộng, trừ phân số.",
        "Cần cẩn thận hơn khi đổi đơn vị đo khối lượng, diện tích và thời gian.",
        "Làm đúng bài tập cơ bản, cần rèn thêm tốc độ tính toán và kiểm tra kết quả.",
        "Cần ôn kĩ công thức tính chu vi, diện tích các hình đã học."
      ],
      poor: [
        "Chưa nắm vững quy tắc quy đồng mẫu số, tính toán với phân số còn sai nhiều.",
        "Cần ôn tập kĩ nội dung phép nhân, phép chia số có nhiều chữ số.",
        "Chưa nắm chắc cách giải các bài toán tổng - hiệu và trung bình cộng.",
        "Còn lúng túng khi đổi đơn vị đo đại lượng, cần luyện tập thường xuyên hơn.",
        "Cần tập trung nghe giảng và làm thêm bài tập cơ bản có hướng dẫn của gia đình.",
        "Tiếp thu kiến thức còn chậm, cần sự kèm cặp sát sao để theo kịp tiến độ lớp."
      ]
    },
    "5": {
      excellent: [
        "Sử dụng thành thạo số thập phân, nắm vững các công thức tính diện tích, thể tích.",
        "Giải toán về tỉ số phần trăm và chuyển động đều rất sáng tạo, chính xác.",
        "Có kỹ năng tự học cao, tìm ra nhiều cách giải hay cho các bài toán phức tạp.",
        "Tư duy logic sắc bén, tính toán nhanh nhạy và trình bày bài giải rất khoa học.",
        "Vận dụng linh hoạt kiến thức Toán học để giải quyết tốt các bài toán thực tiễn.",
        "Hoàn thành xuất sắc chương trình môn Toán, có năng khiếu và niềm yêu thích môn học."
      ],
      good: [
        "Biết tính toán với số thập phân thành thạo. Nắm vững kiến thức về hình học.",
        "Biết vận dụng các kiến thức đã học vào giải các bài toán thực hành.",
        "Thực hiện đúng các phép tính cộng, trừ, nhân, chia số thập phân.",
        "Hiểu và giải được các bài toán về tỉ số phần trăm cơ bản.",
        "Nắm vững công thức tính diện tích, thể tích các hình đã học.",
        "Làm bài cẩn thận, trình bày rõ ràng và biết tự kiểm tra kết quả."
      ],
      fair: [
        "Nắm được các công thức nhưng vận dụng vào bài tập còn hay nhầm lẫn dấu phẩy.",
        "Giải toán chuyển động đều cần chú ý hơn về đơn vị đo thời gian và vận tốc.",
        "Thực hiện được các phép tính cơ bản nhưng giải toán tỉ số phần trăm còn chậm.",
        "Cần rèn thêm kĩ năng đổi đơn vị đo thể tích, diện tích cho chính xác.",
        "Làm bài đôi khi còn vội vàng dẫn đến sai sót nhỏ, cần soát lại bài kĩ hơn.",
        "Cần ôn tập thường xuyên các dạng toán có lời văn để nắm chắc phương pháp giải."
      ],
      poor: [
        "Chưa nắm chắc các phép tính với số thập phân, cần rèn luyện tích cực hơn.",
        "Lúng túng khi giải toán tỉ số phần trăm, cần sự giúp đỡ sát sao từ giáo viên.",
        "Chưa thuộc các công thức tính diện tích, thể tích hình học cơ bản.",
        "Kĩ năng đổi đơn vị đo và đặt tính còn sai nhiều, cần ôn luyện lại từ căn bản.",
        "Cần dành nhiều thời gian hơn để tự luyện bài tập cơ bản và hỏi thầy cô khi chưa hiểu.",
        "Còn gặp khó khăn khi giải toán chuyển động đều, cần sự kèm cặp thêm tại nhà."
      ]
    },
    "general": {
      excellent: [
        "Nắm vững kiến thức, kĩ năng giải toán thành thạo.",
        "Thông minh, tính toán nhanh nhẹn, chính xác.",
        "Có tư duy toán tốt, giải toán có lời văn rất sáng tạo.",
        "Em luôn chủ động tìm tòi nhiều cách giải hay cho một bài toán.",
        "Làm bài nhanh, trình bày khoa học, sạch đẹp. Đáng khen!",
        "Vận dụng tốt kiến thức đã học vào giải quyết các tình huống thực tế."
      ],
      good: [
        "Tính toán cẩn thận, hoàn thành tốt các bài tập được giao.",
        "Nắm vững các phép tính cơ bản và biết ứng dụng vào thực tế.",
        "Hiểu bài nhanh, giải đúng các bài toán có lời văn quen thuộc.",
        "Trình bày bài rõ ràng, sạch sẽ, có ý thức tự giác học tập.",
        "Vận dụng kiến thức đã học thực hiện tốt các bài tập rèn luyện.",
        "Có tiến bộ và nắm chắc kiến thức trọng tâm của môn học."
      ],
      fair: [
        "Làm được các dạng toán cơ bản nhưng tốc độ còn chậm.",
        "Biết làm tính nhưng cần trình bày cẩn thận và sạch đẹp hơn.",
        "Nội dung môn học nắm được nhưng tính toán đôi khi còn nhầm lẫn.",
        "Cần đọc kĩ đề bài và chú ý đơn vị đo khi giải toán có lời văn.",
        "Nắm được kiến thức trọng tâm nhưng đôi lúc còn thụ động trong phát biểu.",
        "Cần rèn thêm tính cẩn thận và kiểm tra lại kết quả sau khi làm bài."
      ],
      poor: [
        "Cần ôn luyện nhiều hơn các kĩ năng tính toán cơ bản.",
        "Còn lúng túng khi giải toán có lời văn, cần rèn luyện thêm.",
        "Chưa nắm chắc kiến thức trọng tâm, cần sự kèm cặp thêm từ giáo viên.",
        "Tiếp thu bài chậm, tính toán chưa cẩn thận, hay nhầm dấu.",
        "Cần tập trung nghe giảng và tích cực làm bài tập cơ bản tại nhà.",
        "Cần dành thêm thời gian ôn lại các bảng cộng, trừ, nhân, chia cơ bản."
      ]
    }
  },
  "Tiếng Việt": {
    "1": {
      excellent: [
        "Đọc trôi chảy, diễn cảm. Viết chữ đúng mẫu, trình bày bài sạch đẹp, rõ ràng.",
        "Vốn từ phong phú, trả lời câu hỏi to, rõ ràng, diễn đạt ý tốt.",
        "Nắm vững quy tắc chính tả, viết bài chính tả ít sai lỗi, đáng khen.",
        "Đọc to, rõ, rành mạch. Có vốn từ phong phú, diễn đạt gãy gọn.",
        "Viết chữ đều nét, đúng độ cao, trình bày vở sạch đẹp, cẩn thận.",
        "Nhận diện âm, vần rất nhanh và đọc hiểu tốt các câu chuyện ngắn."
      ],
      good: [
        "Đọc bài lưu loát với tốc độ đạt yêu cầu. Chữ viết rõ ràng, đúng độ cao.",
        "Nắm được nội dung bài đọc, biết đặt câu với các từ ngữ đã học.",
        "Nghe - viết chính tả tương đối chính xác, biết giữ vở sạch sẽ.",
        "Trả lời đúng các câu hỏi đơn giản về nội dung bài đọc.",
        "Nhớ tốt các âm, vần đã học và biết ghép tiếng, từ chính xác.",
        "Tích cực tham gia luyện đọc và phát biểu ý kiến trong giờ học."
      ],
      fair: [
        "Đọc đúng nhưng còn đánh vần ở một số từ khó, cần luyện đọc nhiều hơn.",
        "Chữ viết đôi khi còn sai khoảng cách giữa các chữ, cần chú ý nắn nót hơn.",
        "Cần luyện đọc trơn hàng ngày để tăng tốc độ đọc và hiểu bài tốt hơn.",
        "Viết chính tả đôi khi còn thiếu dấu thanh, cần chú ý nghe kĩ khi viết.",
        "Trả lời câu hỏi còn ngập ngừng, cần mạnh dạn hơn khi nói trước lớp.",
        "Biết viết chữ đúng mẫu nhưng tốc độ viết còn hơi chậm, cần rèn thêm."
      ],
      poor: [
        "Đọc chậm, chưa nhớ hết các vần đã học. Chữ viết còn sai lỗi chính tả nhiều.",
        "Cần rèn luyện thêm kĩ năng nghe - viết và đọc trơn các câu dài.",
        "Chưa phân biệt tốt một số âm, vần dễ nhầm lẫn, cần phụ huynh kèm đọc thêm.",
        "Chữ viết chưa đúng độ cao, trình bày còn chưa gọn gàng.",
        "Cần ôn lại bảng chữ cái và các vần cơ bản thường xuyên mỗi ngày.",
        "Tiếp thu bài còn chậm, cần động viên và rèn luyện kĩ năng đọc hiểu từng bước."
      ]
    },
    "2": {
      excellent: [
        "Đọc diễn cảm tốt, hiểu sâu nội dung bài. Viết đoạn văn có hình ảnh sinh động.",
        "Chữ viết đẹp, trình bày bài khoa học. Sử dụng từ ngữ linh hoạt, sáng tạo.",
        "Biết đặt câu kiểu Ai là gì? Ai làm gì? rất tốt và tự nhiên.",
        "Vốn từ phong phú, viết chính tả chuẩn xác và giữ vở rất sạch đẹp.",
        "Trả lời câu hỏi mạch lạc, tự tin kể lại câu chuyện theo cách riêng rất hay.",
        "Nắm vững kiến thức tiếng Việt lớp 2, luôn hoàn thành xuất sắc bài tập."
      ],
      good: [
        "Kĩ năng đọc - hiểu tốt. Viết được đoạn văn ngắn theo gợi ý rõ ràng, đủ ý.",
        "Nắm chắc các quy tắc dùng từ đặt câu cơ bản trong chương trình.",
        "Đọc to, rõ ràng, tốc độ đọc đạt yêu cầu và biết ngắt nghỉ đúng dấu câu.",
        "Viết chữ rõ nét, trình bày bài sạch sẽ, ít mắc lỗi chính tả.",
        "Biết lắng nghe và trao đổi tích cực trong các hoạt động luyện nói.",
        "Hoàn thành đầy đủ các bài tập đọc hiểu và viết đoạn văn ngắn."
      ],
      fair: [
        "Đọc bài to, rõ ràng nhưng viết văn còn lặp từ, ý văn chưa phong phú.",
        "Cần chú ý cách ngắt nghỉ hơi đúng dấu câu khi đọc các văn bản dài.",
        "Viết chính tả đôi lúc còn nhầm phụ âm đầu (l/n, s/x, ch/tr).",
        "Cần rèn thêm kĩ năng viết câu đủ chủ ngữ, vị ngữ và đặt đúng dấu chấm.",
        "Hiểu nội dung chính bài đọc nhưng diễn đạt câu trả lời còn ngắn gọn.",
        "Cần đọc thêm sách báo thiếu nhi để mở rộng vốn từ ngữ."
      ],
      poor: [
        "Đọc còn ngập ngừng, kĩ năng viết chính tả và làm văn còn hạn chế.",
        "Cần tăng cường đọc sách báo để mở rộng vốn từ và rèn kĩ năng diễn đạt.",
        "Chữ viết còn chưa đúng mẫu và mắc nhiều lỗi chính tả cơ bản.",
        "Chưa biết cách viết đoạn văn ngắn theo gợi ý, cần hướng dẫn thêm.",
        "Cần luyện đọc trơn và trả lời câu hỏi đơn giản mỗi ngày.",
        "Cần chú ý tập trung nghe giảng và rèn kĩ năng nghe - viết thường xuyên."
      ]
    },
    "3": {
      excellent: [
        "Đọc văn bản trôi chảy, diễn cảm. Viết bài tập làm văn giàu cảm xúc, mạch lạc.",
        "Nắm vững kiến thức về từ và câu. Chữ viết sạch đẹp, đúng quy định.",
        "Có khả năng tóm tắt nội dung bài học và phát biểu ý kiến rất tự tin.",
        "Sử dụng từ ngữ gợi hình, biết viết câu so sánh sinh động trong đoạn văn.",
        "Viết chính tả hầu như không sai lỗi, trình bày bài khoa học và đẹp mắt.",
        "Đọc hiểu sâu sắc nội dung văn bản và trả lời câu hỏi rất sáng tạo."
      ],
      good: [
        "Tiếp thu bài nhanh, đọc rõ ràng, viết chính tả ít sai lỗi.",
        "Biết dùng từ đặt câu phù hợp, hoàn thành tốt các bài tập trong SGK.",
        "Đọc bài lưu loát, hiểu nội dung và trả lời đúng các câu hỏi đọc hiểu.",
        "Viết được đoạn văn đúng yêu cầu, đủ ý và câu văn tương đối mạch lạc.",
        "Chữ viết rõ ràng, sạch sẽ, có ý thức giữ gìn vở ghi chép.",
        "Chủ động tham gia thảo luận nhóm và luyện nói trong giờ học."
      ],
      fair: [
        "Đọc đúng nhưng giọng đọc còn đều đều, cần rèn luyện đọc diễn cảm thêm.",
        "Bài viết văn còn sơ sài, cần tập trung quan sát để có thêm ý hay.",
        "Cần chú ý rèn thêm quy tắc chính tả và viết hoa tên riêng.",
        "Biết cách dùng từ đặt câu nhưng đôi lúc còn lặp từ, cần diễn đạt phong phú hơn.",
        "Cần đọc kĩ câu hỏi đọc hiểu để trả lời sát trọng tâm hơn.",
        "Tốc độ viết bài còn chưa nhanh, cần luyện thêm ở nhà."
      ],
      poor: [
        "Kỹ năng đọc hiểu văn bản còn yếu, chưa trả lời đúng trọng tâm câu hỏi.",
        "Viết chính tả còn sai nhiều lỗi phổ thông, cần rèn luyện thêm chữ viết.",
        "Đọc còn chậm và ngắt nghỉ chưa hợp lí, cần luyện đọc to hàng ngày.",
        "Gặp khó khăn khi viết đoạn văn ngắn, câu văn còn lủng củng.",
        "Cần ôn lại kiến thức cơ bản về từ loại và kiểu câu đã học.",
        "Cần sự kèm cặp sát sao của gia đình trong việc rèn đọc và viết chính tả."
      ]
    },
    "4": {
      excellent: [
        "Đọc diễn cảm các bài văn, bài thơ. Viết đoạn văn miêu tả, kể chuyện rất sắc sảo.",
        "Vốn từ ngữ phong phú, biết sử dụng biện pháp nhân hóa, so sánh sinh động.",
        "Chữ viết đẹp, trình bày bài khoa học, luôn hoàn thành xuất sắc các yêu cầu.",
        "Diễn đạt mạch lạc, giàu cảm xúc, bố cục bài văn rõ ràng và chặt chẽ.",
        "Nắm vững kiến thức về danh từ, động từ, tính từ và các thành phần câu.",
        "Hiểu sâu sắc ý nghĩa bài đọc, có khả năng cảm thụ văn học rất tốt."
      ],
      good: [
        "Đọc bài lưu loát, chữ viết rõ ràng, nắm được các kiến thức về từ và câu.",
        "Biết lập dàn ý và viết bài văn miêu tả đầy đủ các phần, ý văn rõ ràng.",
        "Trả lời đúng và đủ ý các câu hỏi đọc hiểu văn bản.",
        "Viết chính tả cẩn thận, ít mắc lỗi, trình bày bài tương đối sạch đẹp.",
        "Biết vận dụng từ ngữ đã học vào việc đặt câu và viết đoạn văn ngắn.",
        "Có ý thức học tập tốt, tích cực xây dựng bài trong giờ Tiếng Việt."
      ],
      fair: [
        "Tốc độ đọc - viết đạt yêu cầu nhưng cần chú ý hơn về luật chính tả.",
        "Bài văn miêu tả còn lúng túng trong cách dùng từ, cần rèn luyện thêm.",
        "Cần rèn thêm kĩ năng liên kết câu và mở rộng ý khi viết bài tập làm văn.",
        "Nắm được kiến thức về từ và câu nhưng đôi khi còn nhầm lẫn khi làm bài tập.",
        "Cần đọc diễn cảm hơn và chú ý ngắt giọng ở những câu văn dài.",
        "Chữ viết đôi lúc còn chưa đều nét, cần trình bày cẩn thận hơn."
      ],
      poor: [
        "Đọc còn chậm, hay ngắt quãng. Viết văn lủng củng, thiếu logic.",
        "Cần nỗ lực nhiều hơn trong việc học từ vựng và luyện viết đoạn văn.",
        "Còn sai nhiều lỗi chính tả, chưa nắm chắc quy tắc viết hoa tên riêng.",
        "Kĩ năng đọc hiểu còn hạn chế, chưa xác định được ý chính của bài đọc.",
        "Cần rèn luyện thêm cách lập dàn ý cơ bản trước khi viết bài văn.",
        "Cần tích cực đọc sách và luyện viết mỗi ngày với sự hỗ trợ từ gia đình."
      ]
    },
    "5": {
      excellent: [
        "Đọc diễn cảm, thể hiện được hồn của tác phẩm. Bài văn giàu sức biểu cảm.",
        "Sử dụng tiếng Việt linh hoạt, hiệu quả. Có khiếu văn chương, đáng phát huy.",
        "Nắm vững các loại câu và thành phần câu. Trình bày bài viết rất chỉn chu.",
        "Vốn từ ngữ đa dạng, biết dùng từ nối và biện pháp tu từ rất tự nhiên.",
        "Phân tích, cảm thụ văn học sâu sắc và trả lời câu hỏi rất thuyết phục.",
        "Chữ viết đẹp, bài văn có ý tưởng sáng tạo, bố cục chặt chẽ và giàu cảm xúc."
      ],
      good: [
        "Kỹ năng đọc, viết thành thạo. Biết cách viết bài văn miêu tả sinh động.",
        "Nắm chắc các kiến thức về liên kết câu, từ đồng nghĩa, trái nghĩa.",
        "Đọc to, lưu loát, hiểu rõ nội dung và ý nghĩa các bài đọc.",
        "Viết bài văn đủ bố cục ba phần, câu văn rõ nghĩa và ít lỗi chính tả.",
        "Trình bày vở sạch đẹp, có ý thức tự kiểm tra bài trước khi nộp.",
        "Tích cực tham gia thảo luận và trình bày ý kiến rõ ràng trước lớp."
      ],
      fair: [
        "Diễn đạt đôi khi còn chưa mạch lạc, cần chú ý cách dùng từ nối trong văn.",
        "Hoàn thành nội dung môn học, cần rèn luyện thêm kĩ năng cảm thụ văn học.",
        "Bài viết văn còn lặp từ và ý chưa sâu, cần quan sát và đọc thêm sách mẫu.",
        "Cần ôn lại kiến thức về câu ghép và cách liên kết câu trong đoạn văn.",
        "Chú ý soát lỗi chính tả và dấu câu kĩ hơn sau khi viết xong bài.",
        "Tốc độ đọc hiểu đạt yêu cầu nhưng cần luyện trả lời câu hỏi đầy đủ ý hơn."
      ],
      poor: [
        "Chữ viết cẩu thả, sai nhiều lỗi chính tả. Kỹ năng làm văn rất hạn chế.",
        "Cần tập trung nghe giảng và tích cực đọc sách để cải thiện khả năng ngôn ngữ.",
        "Chưa nắm chắc các kiến thức về từ loại và cấu tạo câu ghép.",
        "Bài viết văn còn sơ sài, rời rạc, chưa đảm bảo bố cục cơ bản.",
        "Đọc hiểu còn chậm, cần luyện đọc và trả lời câu hỏi ngắn thường xuyên.",
        "Cần sự kèm cặp, hướng dẫn thêm từ thầy cô và phụ huynh ở nhà."
      ]
    },
    "general": {
      excellent: [
        "Kĩ năng đọc - hiểu và viết rất xuất sắc.",
        "Đọc trôi chảy, diễn cảm, viết văn sáng tạo.",
        "Đọc to, rõ ràng, lưu loát. Viết chính tả chính xác, chữ viết đẹp.",
        "Em có vốn từ phong phú, diễn đạt câu trọn vẹn, sinh động.",
        "Hiểu nội dung bài đọc và trả lời xuất sắc các câu hỏi.",
        "Nắm vững kiến thức về từ và câu, vận dụng làm bài tập rất tốt."
      ],
      good: [
        "Đọc viết khá thành thạo, chữ viết tương đối sạch đẹp.",
        "Hiểu nội dung bài đọc và thực hiện tốt các bài tập.",
        "Kỹ năng nghe, nói, đọc, viết đạt yêu cầu tốt.",
        "Biết vận dụng các từ ngữ đã học vào việc đặt câu cơ bản.",
        "Viết đoạn văn đủ ý, diễn đạt tương đối rõ ràng, ít sai chính tả.",
        "Tích cực tham gia các hoạt động học tập môn Tiếng Việt."
      ],
      fair: [
        "Biết đọc và viết cơ bản nhưng cần luyện thêm tốc độ.",
        "Cần chú ý cách ngắt nghỉ hơi khi đọc những câu văn dài.",
        "Cần rèn luyện thêm kỹ năng viết đoạn văn ngắn cho mạch lạc.",
        "Chữ viết rõ ràng nhưng đôi lúc còn mắc lỗi chính tả, cần cẩn thận hơn.",
        "Hiểu nội dung chính bài đọc nhưng cần mạnh dạn phát biểu hơn.",
        "Cần chăm chỉ đọc sách để mở rộng vốn từ ngữ và ý viết văn."
      ],
      poor: [
        "Mắc nhiều lỗi chính tả, đọc còn chậm và đánh vần.",
        "Kĩ năng đọc hiểu văn bản còn hạn chế, cần rèn luyện thêm.",
        "Chữ viết chưa đúng mẫu, trình bày bài chưa khoa học.",
        "Tốc độ viết bài còn chậm, cần rèn luyện thêm kĩ năng nghe - viết.",
        "Cần nỗ lực hơn trong việc rèn chữ viết và giữ gìn tập vở sạch đẹp.",
        "Cần sự hỗ trợ luyện đọc, viết chính tả mỗi ngày từ gia đình."
      ]
    }
  },
  "Tin học": {
    "general": {
      excellent: [
        "Em thao tác tốt với chuột và bàn phím, thực hiện nhanh, chính xác.",
        "Hoàn thành xuất sắc các yêu cầu bài thực hành trên máy tính.",
        "Có năng khiếu tin học, tiếp thu nhanh các lệnh và phần mềm học tập.",
        "Biết gõ phím đúng quy cách và sử dụng máy tính an toàn, hiệu quả.",
        "Sáng tạo trong các bài thực hành trình chiếu và vẽ hình trên máy.",
        "Tự tin hỗ trợ bạn bè cùng lớp trong giờ học thực hành Tin học."
      ],
      good: [
        "Có kỹ năng sử dụng máy tính cơ bản khá tốt.",
        "Thực hành đầy đủ yêu cầu, nắm bắt tốt các phần mềm học tập.",
        "Biết khởi động, lưu tệp và thoát phần mềm đúng cách.",
        "Có ý thức giữ gìn thiết bị và thực hiện đúng quy tắc an toàn phòng máy.",
        "Thao tác chuột và bàn phím tương đối thành thạo, hoàn thành bài đúng giờ.",
        "Chú ý nghe hướng dẫn và làm theo đúng các bước thực hành."
      ],
      fair: [
        "Đã làm quen được máy tính nhưng thao tác còn chậm.",
        "Cần luyện thêm tốc độ gõ phím và sử dụng chuột cho chính xác.",
        "Hoàn thành bài thực hành cơ bản nhưng đôi lúc còn cần giáo viên nhắc lại bước làm.",
        "Cần chú ý hơn đến cách lưu tệp và đặt tên thư mục đúng yêu cầu.",
        "Nắm được kiến thức lí thuyết nhưng cần mạnh dạn thao tác hơn trên máy.",
        "Cần tập trung nghe hướng dẫn trước khi bắt đầu thực hành."
      ],
      poor: [
        "Kĩ năng thực hành trên máy tính còn rất hạn chế.",
        "Chưa quen với thao tác chuột và bàn phím, cần luyện tập thêm nhiều.",
        "Chưa nắm được các bước khởi động và sử dụng phần mềm cơ bản.",
        "Thường chưa hoàn thiện bài thực hành đúng thời gian, cần hỗ trợ thêm.",
        "Cần chú ý giữ trật tự và tuân thủ đúng quy tắc an toàn khi học trên máy.",
        "Cần ôn lại kiến thức cơ bản và tích cực thực hành theo hướng dẫn của giáo viên."
      ]
    }
  },
  "Đạo đức": {
    "general": {
      excellent: [
        "Nhận biết được hành vi đạo đức đúng, vận dụng tốt vào thực tiễn.",
        "Hăng hái phát biểu, tự giác thực hiện những hành động tốt.",
        "Có hành vi ứng xử phù hợp hoàn cảnh, thực hiện tốt nội quy.",
        "Luôn gương mẫu, lễ phép với thầy cô và sẵn sàng giúp đỡ bạn bè.",
        "Xử lý tình huống đạo đức linh hoạt, phù hợp với thực tiễn cuộc sống.",
        "Có ý thức rèn luyện bản thân và giữ gìn nề nếp lớp học sạch đẹp."
      ],
      good: [
        "Hiểu được cách thức thể hiện những hành vi đạo đức đã học.",
        "Nêu tình huống và giải quyết theo nội dung bài học khá tốt.",
        "Nhận biết được hành vi đúng sai và biết điều chỉnh thái độ.",
        "Có ý thức rèn luyện đạo đức, biết vâng lời thầy cô giáo.",
        "Hòa đồng với bạn bè, tham gia tốt các hoạt động tập thể theo hướng dẫn.",
        "Thực hiện đầy đủ các quy tắc ứng xử văn minh trong nhà trường."
      ],
      fair: [
        "Nắm được kiến thức môn học, cần mạnh dạn hơn khi đưa ra cách xử lí.",
        "Nhận biết được hành vi chưa đúng nhưng đôi lúc chưa biết cách tự sửa.",
        "Biết vâng lời thầy cô nhưng cần tích cực hơn trong các hoạt động chung.",
        "Hoàn thành nội dung bài học nhưng cần vận dụng nhiều hơn vào thực tế.",
        "Đôi lúc còn chưa chú ý lắng nghe ý kiến bạn, cần hòa nhã hơn.",
        "Cần tự giác thực hiện nề nếp và nội quy lớp học đều đặn hơn."
      ],
      poor: [
        "Chưa áp dụng tốt các hành vi đạo đức đã học vào thực tế.",
        "Cần rèn luyện nhiều hơn các hành vi, ứng xử đúng mực trong cuộc sống.",
        "Cần chú ý hơn đến thái độ giao tiếp và cư xử với bạn bè.",
        "Cần tự giác hơn trong việc thực hiện nội quy và nề nếp lớp học.",
        "Nên rèn luyện tính kiềm chế, biết nhận lỗi và sửa lỗi khi mắc sai sót.",
        "Cần sự phối hợp nhắc nhở thường xuyên giữa gia đình và nhà trường."
      ]
    }
  },
  "Tự nhiên và Xã hội": {
    "general": {
      excellent: [
        "Nắm được nội dung bài học và vận dụng xuất sắc vào thực tiễn.",
        "Có vốn hiểu biết về tự nhiên tốt, quan sát và suy luận giỏi.",
        "Tự giác tham gia và thực hiện tốt các hoạt động học tập khám phá.",
        "Em rất ham học hỏi, hiểu rõ các mối quan hệ xã hội cơ bản quanh mình.",
        "Luôn say mê tìm tòi và biết vận dụng bài học vào bảo vệ môi trường.",
        "Biết phân biệt thực vật, động vật và trình bày nhận xét rất rõ ràng."
      ],
      good: [
        "Biết phối hợp với các bạn trong nhóm để hoàn thành nhiệm vụ.",
        "Nhận biết tốt thế giới xung quanh, hoàn thành đầy đủ bài học.",
        "Chăm học bài, thích tìm hiểu kiến thức khoa học, tự nhiên.",
        "Thực hiện tốt các hoạt động tìm hiểu về môi trường và gia đình.",
        "Có ý thức giữ gìn vệ sinh và bảo vệ cảnh quan nơi ở, nơi học.",
        "Nắm vững kiến thức cơ bản và trả lời đúng các câu hỏi gợi mở."
      ],
      fair: [
        "Nắm được kiến thức môn học, cần tập trung quan sát thực tế hơn.",
        "Nắm được kiến thức cơ bản nhưng cần mạnh dạn hơn khi phát biểu.",
        "Hoàn thành nhiệm vụ học tập nhưng cần chủ động hơn khi thảo luận nhóm.",
        "Cần chú ý ghi nhớ tên gọi và đặc điểm của một số sự vật xung quanh.",
        "Biết giữ gìn vệ sinh chung nhưng cần thực hiện đều đặn hơn.",
        "Cần liên hệ bài học với thực tiễn cuộc sống thường xuyên hơn."
      ],
      poor: [
        "Vốn hiểu biết về tự nhiên còn hạn chế, ít tham gia hoạt động.",
        "Chưa nắm vững các kiến thức tự nhiên và xã hội cơ bản.",
        "Cần tích cực quan sát và tìm hiểu thêm về thế giới xung quanh.",
        "Chưa nắm chắc các kiến thức về phòng tránh tai nạn và giữ gìn sức khỏe.",
        "Nên chủ động lắng nghe và tham gia phát biểu xây dựng bài trong giờ học.",
        "Cần ôn tập lại các nội dung cơ bản với sự hướng dẫn của giáo viên, gia đình."
      ]
    }
  },
  "Khoa học": {
    "general": {
      excellent: [
        "Hiểu bài, khám phá và vận dụng tốt kiến thức Khoa học vào cuộc sống.",
        "Chủ động nắm bắt và ghi nhớ kiến thức khoa học tự nhiên rất tốt.",
        "Có kỹ năng quan sát, đặt câu hỏi và thực hành thí nghiệm khoa học tốt.",
        "Luôn say mê khám phá thế giới tự nhiên và có ý thức bảo vệ môi trường.",
        "Diễn đạt chính xác các hiện tượng khoa học và biết giải thích nguyên nhân.",
        "Tích cực tham gia hoạt động nhóm, có nhiều ý tưởng tìm tòi sáng tạo."
      ],
      good: [
        "Nắm vững kiến thức khoa học đã học và biết liên hệ thực tế.",
        "Chăm học, hoàn thành nội dung các bài tìm hiểu khoa học.",
        "Biết kể tên và nhận diện các sự vật, hiện tượng tự nhiên xung quanh.",
        "Có ý thức giữ gìn vệ sinh, bảo vệ sức khỏe và cảnh quan môi trường sống.",
        "Thực hiện đúng các bước quan sát và thí nghiệm đơn giản theo hướng dẫn.",
        "Tham gia thảo luận nhóm nghiêm túc và nắm chắc trọng tâm bài học."
      ],
      fair: [
        "Nắm được nội dung môn học, cần tích cực quan sát hiện tượng thực tế hơn.",
        "Hiểu kiến thức cơ bản nhưng cần mạnh dạn chia sẻ nhận xét trước lớp.",
        "Hoàn thành bài tập theo hướng dẫn, cần chú ý ghi nhớ các khái niệm chính.",
        "Cần rèn luyện thêm kĩ năng mô tả và giải thích hiện tượng khoa học.",
        "Cần chủ động chuẩn bị đồ dùng thực hành và tham gia thảo luận nhóm nhiều hơn.",
        "Cần ôn tập lại mối liên hệ giữa kiến thức bài học và đời sống hàng ngày."
      ],
      poor: [
        "Chưa hoàn thành kiến thức, kỹ năng cơ bản của môn Khoa học.",
        "Cần tích cực, chủ động hơn trong học tập và quan sát bài học.",
        "Vốn hiểu biết về tự nhiên còn hạn chế, cần đọc thêm sách khoa học thiếu nhi.",
        "Còn lúng túng khi mô tả các hiện tượng tự nhiên và làm thí nghiệm đơn giản.",
        "Cần tập trung nghe giảng và ghi chép đầy đủ nội dung trọng tâm.",
        "Cần ôn luyện thêm kiến thức cơ bản với sự hỗ trợ của giáo viên và gia đình."
      ]
    }
  },
  "Lịch sử và Địa lí": {
    "general": {
      excellent: [
        "Nắm vững kiến thức lịch sử, địa lí, biết vận dụng vào thực tiễn tuyệt vời.",
        "Tiếp thu nhanh, ghi nhớ các sự kiện và đặc điểm địa lí rất tốt.",
        "Có trí nhớ tốt về các cột mốc lịch sử và biết xác định vị trí địa lí chính xác.",
        "Diễn đạt mạch lạc, biết liên hệ kiến thức lịch sử - địa lí với đời sống.",
        "Hiểu rõ mối quan hệ giữa thiên nhiên và hoạt động sản xuất của con người.",
        "Tích cực tìm tòi tư liệu lịch sử, địa lí và chia sẻ sôi nổi trong giờ học."
      ],
      good: [
        "Biết liên hệ kiến thức Lịch sử - Địa lí vào đời sống.",
        "Nắm vững kiến thức cơ bản và hoàn thành đầy đủ bài học.",
        "Thực hiện tốt các bài tập thực hành trên bản đồ, lược đồ và sơ đồ.",
        "Có thái độ học tập nghiêm túc, tích cực nghe giảng và ghi nhớ bài.",
        "Biết cách xem lược đồ và xác định các địa danh, vùng miền cơ bản.",
        "Trình bày được nội dung chính của các sự kiện lịch sử tiêu biểu."
      ],
      fair: [
        "Nắm được kiến thức cơ bản nhưng cần tích cực chủ động hơn.",
        "Hiểu nội dung môn học nhưng cần học kỹ hơn các mốc lịch sử, sự kiện.",
        "Biết đọc lược đồ cơ bản nhưng đôi lúc còn lúng túng khi xác định vị trí.",
        "Cần rèn luyện thêm khả năng trình bày kiến thức cho rõ ràng, mạch lạc.",
        "Cần chú ý ôn tập lại tên địa danh và đặc điểm tự nhiên từng vùng miền.",
        "Cần mạnh dạn hơn khi trả lời câu hỏi và thảo luận nhóm."
      ],
      poor: [
        "Chưa hoàn thành kiến thức, kĩ năng cơ bản môn Lịch sử - Địa lí.",
        "Cần tập trung hơn để nắm vững các sự kiện lịch sử cơ bản.",
        "Kỹ năng đọc bản đồ, lược đồ và xác định vị trí còn chưa tốt.",
        "Vốn hiểu biết về xã hội còn hạn chế, cần đọc thêm sách báo tham khảo.",
        "Cần rèn luyện thêm kĩ năng ghi nhớ ý chính của bài học.",
        "Cần dành thêm thời gian ôn tập lại các nội dung trọng tâm ở nhà."
      ]
    }
  },
  "Công nghệ": {
    "general": {
      excellent: [
        "Nắm vững kiến thức Công nghệ, vận dụng linh hoạt vào thực hành.",
        "Tích cực, chủ động tiếp thu bài, thao tác thủ công, kỹ thuật khéo léo.",
        "Sản phẩm kĩ thuật làm nhanh, đẹp, chắc chắn và có tính ứng dụng cao.",
        "Nắm vững quy trình làm sản phẩm và luôn sử dụng dụng cụ an toàn.",
        "Có khả năng sáng tạo trong lắp ráp mô hình và thiết kế sản phẩm.",
        "Nhiệt tình hướng dẫn, hỗ trợ các bạn trong giờ học thực hành."
      ],
      good: [
        "Biết vận dụng bài học công nghệ, kỹ thuật vào thực tiễn.",
        "Hoàn thành các sản phẩm thực hành theo đúng yêu cầu bài học.",
        "Biết sử dụng các dụng cụ học tập an toàn và đúng quy trình.",
        "Chuẩn bị đầy đủ vật liệu thực hành và giữ vệ sinh góc học tập tốt.",
        "Thao tác lắp ráp, cắt dán tương đối gọn gàng và đúng kĩ thuật.",
        "Tích cực hợp tác cùng nhóm để hoàn thiện sản phẩm chung."
      ],
      fair: [
        "Hoàn thành nội dung chương trình môn Công nghệ nhưng còn chưa nhanh.",
        "Cần tích cực thực hành và chủ động hơn trong giờ học.",
        "Sản phẩm đạt yêu cầu cơ bản, cần chú ý tính thẩm mĩ và độ chắc chắn hơn.",
        "Cần đọc kĩ các bước hướng dẫn trước khi bắt đầu thao tác thực hành.",
        "Đôi lúc còn quên mang dụng cụ thực hành, cần chuẩn bị chu đáo hơn.",
        "Cần rèn thêm sự khéo léo khi thao tác với kéo, keo và chi tiết nhỏ."
      ],
      poor: [
        "Chưa hoàn thành kiến thức, kĩ năng thực hành môn Công nghệ.",
        "Thao tác lắp ráp, cắt dán còn lóng ngóng, sản phẩm chưa hoàn thiện.",
        "Cần chú ý tìm hiểu thêm quy trình thực hiện các bài học cơ bản.",
        "Cần cẩn thận hơn khi sử dụng các dụng cụ thực hành trong lớp.",
        "Cần chuẩn bị đầy đủ đồ dùng học tập trước khi đến tiết học.",
        "Cần tập trung quan sát cô hướng dẫn mẫu và thực hành thêm ở nhà."
      ]
    }
  },
  "Hoạt động trải nghiệm": {
    "general": {
      excellent: [
        "Tự tin khi tham gia hoạt động tập thể, vận dụng tốt kỹ năng xử lý tình huống.",
        "Biết chia sẻ, khám phá bản thân và môi trường xung quanh xuất sắc.",
        "Chủ động tham gia các trải nghiệm và biết rút ra bài học ý nghĩa.",
        "Tích cực đóng góp ý kiến sáng tạo để xây dựng hoạt động của lớp.",
        "Biết lập thời gian biểu khoa học và tự chăm sóc, phục vụ bản thân rất tốt.",
        "Thể hiện sự quý trọng người thân và lan tỏa cảm xúc tích cực đến bạn bè."
      ],
      good: [
        "Tham gia thảo luận tích cực, nhiệt tình, đoàn kết với bạn bè.",
        "Nhận biết được những việc nên và không nên làm, hoàn thành nhiệm vụ.",
        "Tham gia đầy đủ các hoạt động trải nghiệm theo đúng hướng dẫn.",
        "Có thái độ cầu tiến, biết lắng nghe và tôn trọng chia sẻ của bạn bè.",
        "Thực hiện tốt các nhiệm vụ cá nhân trong hoạt động chung của lớp.",
        "Biết sắp xếp đồ dùng cá nhân, góc học tập ngăn nắp và gọn gàng."
      ],
      fair: [
        "Hoàn thành nội dung môn học, cần mạnh dạn hơn khi giao tiếp.",
        "Cần tự tin hơn khi tham gia các hoạt động tập thể của lớp, trường.",
        "Tham gia hoạt động theo nhóm tốt nhưng cần chủ động nêu ý kiến cá nhân.",
        "Cần rèn thêm kĩ năng tự phục vụ và sắp xếp đồ dùng cá nhân gọn gàng hơn.",
        "Đôi lúc còn rụt rè khi chia sẻ cảm xúc, cần cởi mở với bạn bè hơn.",
        "Cần tích cực hơn trong các hoạt động lao động tập thể tại lớp."
      ],
      poor: [
        "Chưa mạnh dạn, chưa biết tự chăm sóc bản thân và xử lý tình huống.",
        "Cần tích cực tham gia các hoạt động trường lớp hơn nữa.",
        "Còn thụ động trong giờ học, cần chủ động trao đổi với thầy cô và bạn bè.",
        "Nên rèn luyện thêm kỹ năng giao tiếp và tự phục vụ hàng ngày.",
        "Cần chú ý lắng nghe hướng dẫn để hoàn thành nhiệm vụ trong hoạt động chung.",
        "Cần sự động viên từ gia đình và thầy cô để tự tin hơn khi hòa nhập tập thể."
      ]
    }
  },
  "Âm nhạc": {
    "general": {
      excellent: [
        "Hát hay, biểu diễn tự nhiên, đúng giai điệu và cảm thụ âm nhạc tốt.",
        "Thuộc lời ca, tự tin kết hợp vận động phụ hoạ cho bài hát rất sinh động.",
        "Có năng khiếu âm nhạc, cảm nhận tiết tấu và nhịp điệu rất tốt.",
        "Tích cực tham gia các hoạt động văn nghệ của lớp, trường.",
        "Thể hiện tốt sắc thái bài hát và biết phối hợp bộ gõ cơ thể nhịp nhàng.",
        "Biết hát kết hợp múa minh họa một cách sáng tạo và cuốn hút."
      ],
      good: [
        "Thuộc lời, hát đúng giai điệu bài hát, biết gõ đệm nhịp nhàng.",
        "Hát to rõ lời, hoàn thành tốt các nội dung âm nhạc đã học.",
        "Biết kết hợp vừa hát vừa gõ đệm theo phách và theo nhịp.",
        "Có thái độ học tập vui vẻ, hòa đồng cùng các bạn trong giờ Âm nhạc.",
        "Hát tự nhiên, giọng trong sáng và tích cực luyện tập trên lớp.",
        "Biết lắng nghe và thực hiện đúng hiệu lệnh bắt nhịp của giáo viên."
      ],
      fair: [
        "Biết hát theo giai điệu, cần mạnh dạn hơn khi kết hợp phụ họa.",
        "Thuộc bài hát cơ bản nhưng cần chú ý biểu diễn tự nhiên hơn.",
        "Hát được bài hát đã học nhưng đôi lúc còn chưa đúng cao độ.",
        "Cần chú ý lắng nghe giáo viên hướng dẫn phát âm và lấy hơi.",
        "Biết gõ đệm cơ bản nhưng cần luyện tập thêm cho đúng nhịp phách.",
        "Cần tự tin hơn khi hát đơn ca hoặc biểu diễn theo nhóm nhỏ."
      ],
      poor: [
        "Chưa thuộc lời bài hát, hát chưa đúng giai điệu.",
        "Nhút nhát, chưa tích cực tham gia các hoạt động âm nhạc.",
        "Giọng hát còn nhỏ, cần mạnh dạn luyện tập hát theo lớp thường xuyên.",
        "Chưa nắm vững nhịp điệu bài hát, cần luyện gõ đệm thêm ở nhà.",
        "Cần tập trung nghe giảng và chú ý khi thầy cô hướng dẫn hát mẫu.",
        "Cần động viên thêm để em yêu thích và tự tin hơn trong giờ học Âm nhạc."
      ]
    }
  },
  "Mĩ thuật": {
    "general": {
      excellent: [
        "Khéo tay, luôn hoàn thành bài vẽ/sản phẩm nhanh, đẹp, có sáng tạo.",
        "Biết chọn lọc màu sắc hài hoà, có mắt thẩm mỹ tốt, thể hiện ý tưởng xuất sắc.",
        "Có trí tưởng tượng phong phú, sản phẩm tạo hình độc đáo và sinh động.",
        "Thể hiện tốt các kĩ thuật vẽ, cắt dán và tạo hình đã học.",
        "Biết sử dụng vật liệu sẵn có để tạo ra các sản phẩm mĩ thuật sáng tạo.",
        "Giới thiệu sản phẩm rõ ràng, tự tin và biết chia sẻ cảm nhận về tranh."
      ],
      good: [
        "Sản phẩm đúng yêu cầu, biết mô tả hình ảnh, màu sắc đẹp.",
        "Nắm được cách thực hành và vận dụng tạo sản phẩm đạt chất lượng tốt.",
        "Hoàn thành sản phẩm đúng thời gian và đúng chủ đề bài học.",
        "Biết cách sử dụng màu sắc cơ bản phù hợp với nội dung bài vẽ.",
        "Có ý thức giữ gìn vệ sinh lớp học và bảo quản tốt đồ dùng vẽ.",
        "Trình bày sản phẩm gọn gàng và tích cực tham gia nhận xét cùng bạn."
      ],
      fair: [
        "Hoàn thành bài tập mĩ thuật cơ bản, cần tô màu đều nét hơn.",
        "Sản phẩm đạt yêu cầu nhưng cần thêm sự sáng tạo và cẩn thận.",
        "Bố cục bài vẽ tương đối rõ, cần chú ý phối màu cho hài hòa hơn.",
        "Cần tập trung hơn để hoàn thành sản phẩm đúng tiến độ trên lớp.",
        "Nên rèn luyện thêm kĩ năng vẽ nét và giữ giấy vẽ phẳng, sạch sẽ.",
        "Cần mạnh dạn hơn khi giới thiệu ý tưởng sản phẩm của mình trước lớp."
      ],
      poor: [
        "Chưa hoàn thành sản phẩm mĩ thuật, nét vẽ còn lúng túng.",
        "Chưa có ý thức chuẩn bị đầy đủ đồ dùng học tập vẽ.",
        "Hình vẽ chưa rõ nét, màu sắc còn đơn điệu hoặc tô lem ra ngoài.",
        "Cần rèn luyện thêm kĩ năng sử dụng bút chì, sáp màu và kéo thủ công.",
        "Cần tập trung quan sát hướng dẫn mẫu và thực hành thêm ở nhà.",
        "Cần động viên thêm để em tự tin thể hiện ý tưởng qua tranh vẽ."
      ]
    }
  },
  "Giáo dục thể chất": {
    "general": {
      excellent: [
        "Hoàn thành xuất sắc bài thể dục, tham gia tích cực, nhiệt tình các trò chơi.",
        "Lượng vận động đảm bảo, tác phong nhanh nhẹn, khỏe mạnh.",
        "Thực hiện chuẩn xác, dứt khoát các động tác thể dục và đội hình đội ngũ.",
        "Có thể lực tốt, luôn phối hợp ăn ý cùng đồng đội trong trò chơi vận động.",
        "Thực hiện tốt vệ sinh sân tập và gương mẫu trong giờ học.",
        "Có ý thức rèn luyện thể dục thể thao đều đặn, phát huy tốt năng khiếu."
      ],
      good: [
        "Có ý thức rèn luyện tốt, tham gia đầy đủ các hoạt động vận động.",
        "Biết tự giác tập luyện, chơi trò chơi tích cực và đúng luật.",
        "Thực hiện đúng các động tác thể dục cơ bản theo nhịp hô.",
        "Đảm bảo lượng vận động của bài tập và tuân thủ tốt hiệu lệnh giáo viên.",
        "Có tinh thần đoàn kết, hòa đồng cùng bạn khi tập luyện trên sân.",
        "Giữ gìn trật tự, trang phục gọn gàng phù hợp với giờ học thể chất."
      ],
      fair: [
        "Thực hiện được cơ bản các động tác, cần cố gắng nhanh nhẹn hơn.",
        "Có tham gia vận động nhưng đôi khi chưa thực sự chú ý tư thế.",
        "Nắm được luật chơi nhưng cần phối hợp tích cực hơn với đồng đội.",
        "Cần rèn luyện thêm sự dẻo dai và sức bền qua các bài tập nhẹ nhàng.",
        "Cần chú ý lắng nghe hiệu lệnh và tập đều động tác cùng cả lớp.",
        "Cần nâng cao tinh thần tự giác trong phần khởi động và thả lỏng."
      ],
      poor: [
        "Chưa hoàn thành động tác thể dục, cần tự giác rèn luyện nhiều hơn.",
        "Chưa tích cực tham gia các trò chơi vận động tập thể.",
        "Động tác chưa dứt khoát, cần tập trung quan sát giáo viên làm mẫu.",
        "Thể lực còn hạn chế, cần thường xuyên vận động và tập thể dục nhẹ ở nhà.",
        "Cần chú ý giữ trật tự và tuân thủ đúng quy định an toàn khi tập luyện.",
        "Cần động viên thêm để em hứng thú và tự tin hơn trong giờ thể dục."
      ]
    }
  },
  "Tiếng Anh": {
    "general": {
      excellent: [
        "Sử dụng Tiếng Anh hiệu quả, nghe và phản hồi cực tốt trong giao tiếp.",
        "Nắm vững kiến thức, tự tin nói các cụm từ/câu đơn giản lưu loát.",
        "Có vốn từ vựng phong phú, phát âm chuẩn và ngữ điệu tự nhiên.",
        "Tiếp thu bài nhanh, đạt kết quả xuất sắc các bài tập nghe, nói, đọc, viết.",
        "Ngữ pháp vững, diễn đạt câu tiếng Anh chính xác và sáng tạo.",
        "Luôn hứng thú, tích cực xung phong trong các hoạt động giao tiếp tiếng Anh."
      ],
      good: [
        "Nắm vững kiến thức Tiếng Anh, giao tiếp tốt trong ngữ cảnh quen thuộc.",
        "Thể hiện sự hứng thú, hoàn thành tốt các bài nghe và nói Tiếng Anh.",
        "Nắm được các từ vựng và cấu trúc câu cơ bản của chương trình.",
        "Thực hiện tốt các bài đọc hiểu và viết câu ngắn đơn giản.",
        "Có ý thức học tập nghiêm túc và tích cực tham gia trò chơi ngôn ngữ.",
        "Bước đầu biết áp dụng từ vựng đã học vào các tình huống thực tế."
      ],
      fair: [
        "Nắm được kiến thức Tiếng Anh cơ bản, có thể giao tiếp ở mức đơn giản.",
        "Hoàn thành đầy đủ bài tập Tiếng Anh nhưng cần rèn thêm kỹ năng nghe.",
        "Cần chú ý luyện phát âm chuẩn xác hơn các từ vựng mới.",
        "Biết một số mẫu câu cơ bản nhưng phản xạ nói còn chưa nhanh.",
        "Cần ôn lại từ vựng và cách viết chính tả tiếng Anh thường xuyên hơn.",
        "Cần mạnh dạn hơn khi tham gia luyện nói cặp đôi và trước lớp."
      ],
      poor: [
        "Gặp nhiều khó khăn trong việc tiếp thu từ vựng và giao tiếp Tiếng Anh.",
        "Chưa thể hiện được kiến thức và kỹ năng Tiếng Anh cơ bản.",
        "Vốn từ vựng còn hạn chế, phát âm chưa chuẩn, cần luyện nghe nhiều hơn.",
        "Cần tập trung hơn để nắm vững các cấu trúc câu căn bản đã học.",
        "Kỹ năng nghe và nói còn rất rụt rè, cần được khích lệ và kèm cặp thêm.",
        "Cần dành thời gian ôn từ vựng và nghe băng mẫu đều đặn mỗi ngày tại nhà."
      ]
    }
  }
};
