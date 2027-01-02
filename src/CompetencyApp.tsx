import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as XLSX from 'xlsx';
import { 
  Upload, 
  FileDown, 
  Settings, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle,
  Check,
  Info, 
  Pencil, 
  X, 
  Save, 
  Plus, 
  Trash2, 
  RotateCcw,
  ChevronUp,
  ChevronDown,
  LayoutList,
  BookOpen
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const defaultCommentBank = `Năng lực/Phẩm chất,Mức,Nhận xét
Yêu nước,Tốt,"Em yêu thiên nhiên, quê hương và có những việc làm thiết thực bảo vệ thiên nhiên. | Em tích cực tham gia các hoạt động tập thể và thực hiện tốt nội quy trường lớp. | Em biết trân trọng, bảo vệ tự nhiên và tự hào về truyền thống quê hương. | Luôn tự hào về người thân, gia đình và truyền thống tốt đẹp của dân tộc. | Có ý thức giữ vệ sinh môi trường, không xả rác bừa bãi. | Biết trân trọng, giữ gìn và bảo vệ các di sản văn hóa của địa phương. | Biết trân trọng, giữ gìn, bảo vệ tự nhiên, có thái độ hành vi tôn trọng các qui định chung. | Biết quý trọng và yêu vẻ đẹp thiên nhiên, vẻ đẹp của quê hương đất nước qua các bài học."
Yêu nước,Đạt,"Em có ý thức thực hiện nội quy và tham gia các hoạt động chung. | Em biết yêu quê hương đất nước qua các bài học. | Em tham gia đầy đủ các hoạt động của trường lớp. | Biết nhắc nhở các bạn cùng tham gia bảo vệ môi trường xung quanh. | Bước đầu biết thể hiện tình yêu quê hương qua những hành động cụ thể. | Có tinh thần học hỏi về truyền thống quê hương."
Yêu nước,Cần cố gắng,"Em cần tích cực hơn trong các hoạt động tập thể. | Em cần có ý thức hơn trong việc bảo vệ môi trường và của công. | Em ít tham gia các phong trào của lớp, cần cố gắng hơn. | Cần chú ý hơn đến việc giữ gìn vệ sinh chung nơi công cộng."
Nhân ái,Tốt,"Em hòa đồng, biết giúp đỡ và chia sẻ với bạn bè. | Em vui vẻ hòa đồng, tôn trọng người lớn tuổi, yêu quý bạn bè. | Em có tấm lòng nhân ái, sẵn sàng giúp đỡ người gặp hoàn cảnh khó khăn. | Luôn biết quan tâm, chăm sóc và giúp đỡ ông bà, cha mẹ, thầy cô. | Em luôn biết cảm thông và sẵn sàng chia sẻ niềm vui, nỗi buồn cùng mọi người xung quanh. | Biết cách kết bạn và giữ gìn tình bạn; hòa nhã với mọi người xung quanh. | Yêu quý tình bạn, đoàn kết cùng bạn bè, biết chia sẻ những khó khăn với mọi người. | Luôn sẵn lòng giúp đỡ bạn bè trong học tập và cuộc sống."
Nhân ái,Đạt,"Em cư xử hòa nhã với bạn bè và thầy cô. | Em biết yêu thương và giúp đỡ bạn bè phù hợp với hoàn cảnh. | Em biết chia sẻ buồn vui cùng bạn bè trong lớp. | Biết tôn trọng sự khác biệt của bạn bè trong lớp. | Thực hiện tốt các quy tắc ứng xử văn minh trong nhà trường."
Nhân ái,Cần cố gắng,"Em cần chủ động hơn trong việc giúp đỡ bạn bè. | Em còn hay trêu chọc bạn, cần đoàn kết hơn. | Em chưa biết kiềm chế cảm xúc, cần hòa nhã hơn với bạn. | Nên tham gia tích cực hơn vào các hoạt động thiện nguyện của lớp."
Chăm chỉ,Tốt,"Em đi học đầy đủ, đúng giờ, tự giác thực hiện nhiệm vụ học tập. | Em chăm học và hoàn thành xuất sắc nhiệm vụ học tập. | Em có ý thức học hỏi, tự giác làm bài và có ý chí vượt khó. | Luôn tích cực phát biểu xây dựng bài và tham gia vào hoạt động nhóm. | Tự giác tập luyện thể dục, thể thao; có ý chí vượt khó trong học tập. | Tự tin khi phát biểu và có tinh thần học hỏi cao. | Luôn nỗ lực trong học tập, thực hiện tốt các bài tập về nhà."
Chăm chỉ,Đạt,"Em có ý thức học tập và đạt các nhiệm vụ được giao. | Em chăm chú nghe giảng và làm bài tập đầy đủ. | Em nắm vững các bài học trên lớp. | Bước đầu có tinh thần tự học, làm bài đầy đủ và đúng hạn."
Chăm chỉ,Cần cố gắng,"Em cần tập trung hơn trong học tập. | Em chưa chăm học đều, thường xuyên quên sách vở. | Em hay làm việc riêng trong giờ học, cần chú ý hơn."
Trung thực,Tốt,"Em trung thực trong học tập và sinh hoạt, không tham của rơi. | Em luôn thật thà, biết nhận lỗi và sửa lỗi khi mắc sai sót. | Em không nói dối, trung thực trong kiểm tra và đánh giá. | Không đồng tình với các hành vi thiếu trung thực; biết nhận lỗi và sửa lỗi khi phạm lỗi. | Biết nhận lỗi và sửa sai khi phạm lỗi, không nói dối và không nói sai về người khác."
Trung thực,Đạt,"Em thực hiện tương đối tốt các yêu cầu học tập, biết nhận lỗi. | Em có ý thức nói thật, không lấy đồ của bạn. | Em biết đồng tình với những hành vi trung thực."
Trung thực,Cần cố gắng,"Em cần mạnh dạn và trung thực hơn trong học tập. | Em chưa tự giác nhận lỗi khi làm sai. | Em còn chưa thật thà trong một số hoạt động, cần khắc phục."
Trách nhiệm,Tốt,"Em có trách nhiệm với công việc được giao ở trường, lớp. | Em có ý thức bảo vệ của công, giữ gìn vệ sinh môi trường sạch sẽ. | Em luôn hoàn thành xuất sắc các nhiệm vụ do nhóm phân công. | Có ý thức bảo vệ của công, giữ gìn và bảo vệ môi trường. | Biết quý trọng công sức lao động của người khác và thực hiện tốt nhiệm vụ được giao."
Trách nhiệm,Đạt,"Em thực hiện tương đối đầy đủ nhiệm vụ được giao. | Em có tham gia trực nhật và giữ vệ sinh lớp. | Em biết bảo quản đồ dùng học tập của bản thân."
Trách nhiệm,Cần cố gắng,"Em cần nâng cao tinh thần trách nhiệm với tập thể. | Em hay quên trực nhật, cần có ý thức hơn. | Em chưa biết bảo vệ của chung, cần nhắc nhở nhiều."
Tự chủ và tự học,Tốt,"Em có ý thức tự học và tự chủ trong mọi vấn đề. | Em có khả năng tự thực hiện tốt các nhiệm vụ học tập. | Em tự giác làm bài không cần nhắc nhở, biết tự điều chỉnh hành vi. | Em luôn chủ động tìm kiếm kiến thức và áp dụng vào cuộc sống một cách sáng tạo. | Nêu được thắc mắc về sự vật, hiện tượng xung quanh; bộc lộ được sở thích cá nhân. | Có ý thức tự học và tự chủ trong mọi vấn đề; biết vận dụng kiến thức vào thực tế."
Tự chủ và tự học,Đạt,"Em bước đầu biết tự thực hiện nhiệm vụ học tập. | Em biết tự phục vụ nhu cầu bản thân ở mức cơ bản. | Em hoàn thành bài tập khi có sự hướng dẫn của giáo viên."
Tự chủ và tự học,Cần cố gắng,"Em chưa có ý thức tự học, cần nhắc nhở nhiều. | Em phụ thuộc vào người khác, chưa tự giác làm bài. | Em cần chủ động hơn trong học tập và rèn luyện."
Giao tiếp và hợp tác,Tốt,"Em trình bày rõ ràng, ngắn gọn nội dung cần trao đổi. | Em biết trao đổi ý kiến cùng bạn rất tốt, mạnh dạn đưa ra ý kiến cá nhân. | Em có khả năng phối hợp với bạn bè khi làm việc nhóm rất hiệu quả. | Em luôn biết lắng nghe và tôn trọng ý kiến của mọi thành viên trong đội. | Biết trình bày ý kiến của mình trước đám đông một cách tự tin. | Biết hợp tác theo nhóm để thảo luận và chấp hành tốt sự phân công trong nhóm."
Giao tiếp và hợp tác,Đạt,"Em biết cách giao tiếp cơ bản và hợp tác với nhóm. | Em biết lắng nghe và chia sẻ ý kiến với các bạn. | Em tham gia hoạt động nhóm tương đối tốt."
Giao tiếp và hợp tác,Cần cố gắng,"Em chưa mạnh dạn trong giao tiếp và hợp tác. | Em còn thụ động, ít phát biểu, cần cố gắng hơn. | Em ít tham gia vào các hoạt động thảo luận nhóm."
Giải quyết vấn đề,Tốt,"Em biết thu thập thông tin và nhận diện tình huống, nhận ra những vấn đề đơn giản. | Em có năng lực giải quyết vấn đề, sáng tạo trong học tập. | Em xử lý tình huống nhanh, chính xác và có ý tưởng độc đáo. | Có khả năng thu thập thông tin và nhận diện tình huống tốt. | Có năng lực giải quyết vấn đề linh hoạt và sáng tạo trong thực tiễn."
Giải quyết vấn đề,Đạt,"Em có khả năng giải quyết các vấn đề cơ bản. | Em bước đầu biết cách thức giải quyết vấn đề theo hướng dẫn. | Em biết xử lý các tình huống quen thuộc trong bài học."
Giải quyết vấn đề,Cần cố gắng,"Em cần rèn luyện thêm kỹ năng nhận diện và giải quyết vấn đề. | Em còn lúng túng khi xử lý các tình huống mới, cần được hướng dẫn thêm. | Em cần tích cực suy nghĩ và mạnh dạn đưa ra cách giải quyết của bản thân."
Khoa học,Tốt,"Em nắm vững kiến thức khoa học và biết vận dụng hiệu quả vào cuộc sống. | Em chủ động tìm tòi, khám phá thế giới tự nhiên rất tích cực. | Em có kỹ năng quan sát, nhận xét và thực hành khoa học tốt."
Khoa học,Đạt,"Nội dung kiến thức môn học đạt yêu cầu. | Nắm được kiến thức cơ bản và biết vận dụng bài học vào thực tiễn. | Biết kể tên và nhận diện các sự vật hiện tượng xung quanh."
Khoa học,Cần cố gắng,"Cần tích cực chủ động trong học tập hơn. | Chưa đạt kiến thức kĩ năng của môn học. | Vốn hiểu biết về tự nhiên còn hạn chế."
Thẩm mĩ,Tốt,"Có khiếu thẩm mĩ, thực hành gấp cắt dán sản phẩm đẹp, sáng tạo. | Hát hay, biểu diễn tự nhiên, tự tin thể hiện sắc thái bài hát. | Em luôn hoàn thành bài vẽ nhanh và có nhiều ý tưởng độc đáo. | Biết phối hợp màu sắc hài hòa và có trí tưởng tượng phong phú."
Thẩm mĩ,Đạt,"Sản phẩm đạt yêu cầu. | Thuộc lời ca, hát đúng giai điệu bài hát. | Biết phối hợp màu sắc cơ bản trong các bài vẽ."
Thẩm mĩ,Cần cố gắng,"Cần nhanh nhẹn hơn trong các thao tác kĩ thuật. | Hát còn nhỏ, chưa đúng giai điệu, cần luyện tập thêm. | Sản phẩm mĩ thuật chưa đạt yêu cầu."
Thể chất,Tốt,"Lượng vận động tốt, tham gia tích cực các trò chơi. | Thực hiện chuẩn xác các động tác thể dục, nhanh nhẹn, hoạt bát. | Em tự giác tập luyện thể dục thể thao, phát huy tốt năng khiếu."
Thể chất,Đạt,"Em đã thực hiện cơ bản nội dung, động tác đã học. | Có ý thức rèn luyện, tham gia các trò chơi vận động. | Đảm bảo lượng vận động của bài tập."
Thể chất,Cần cố gắng,"Chưa tích cực tham gia vận động, hay đùa nghịch trong giờ. | Chưa hoàn thành kỹ thuật động tác, cần cố gắng hơn. | Thể lực còn yếu, cần thường xuyên tập luyện thể thao."
Công nghệ,Tốt,"Em có hiểu biết tốt về công nghệ và biết vận dụng thực hành. | Sản phẩm kĩ thuật nhanh, đẹp và có tính ứng dụng cao. | Có khả năng lắp ráp, thao tác các mô hình công nghệ xuất sắc. | Nắm vững quy trình làm sản phẩm và biết sử dụng công cụ an toàn."
Công nghệ,Đạt,"Em có kiến thức cơ bản về môn công nghệ. | Sản phẩm thực hành hoàn thành đạt yêu cầu của bài học. | Biết sử dụng các dụng cụ an toàn trong giờ học."
Công nghệ,Cần cố gắng,"Em cần chú ý tìm hiểu thêm kiến thức về công nghệ. | Thao tác lắp ráp còn lóng ngóng, chưa hoàn thiện sản phẩm. | Cần cẩn thận hơn khi sử dụng các dụng cụ thực hành."
Tin học,Tốt,"Em thao tác tốt với chuột và bàn phím, sử dụng máy tính an toàn. | Thực hiện nhanh và chính xác các thao tác cơ bản trên phần mềm. | Có năng khiếu tin học, tiếp thu nhanh các lệnh trên máy tính. | Biết khai thác internet phục vụ học tập một cách hiệu quả."
Tin học,Đạt,"Em biết thực hiện được các thao tác cơ bản với máy tính. | Biết khởi động, thoát phần mềm đúng cách. | Hoàn thành các bài tập thực hành trên máy ở mức cơ bản."
Tin học,Cần cố gắng,"Em cần thực hành nhiều hơn các thao tác máy tính. | Chưa quen với thao tác chuột và bàn phím. | Chưa nắm được các bước khởi động và sử dụng phần mềm."
Đạo đức,Tốt,"Em luôn thực hiện tốt các quy định về đạo đức, lối sống, biết kính trọng thầy cô. | Em có ý thức đạo đức tốt, luôn giúp đỡ bạn bè và cư xử lễ phép. | Em luôn gương mẫu trong việc thực hiện các chuẩn mực đạo đức nhà trường. | Em có ý thức rèn luyện đạo đức tốt, biết quan tâm và chia sẻ với mọi người."
Đạo đức,Đạt,"Em có ý thức rèn luyện đạo đức, biết vâng lời thầy cô giáo. | Em biết phân biệt đúng sai và có thái độ cư xử đúng mực. | Em thực hiện được các yêu cầu về đạo đức trong học tập và sinh hoạt. | Em hòa đồng với bạn bè, có thái độ cầu thị và ham học hỏi."
Đạo đức,Cần cố gắng,"Em cần chú ý hơn đến thái độ giao tiếp và cư xử với bạn bè. | Em cần tự giác hơn trong việc thực hiện nội quy và nề nếp lớp học. | Em nên rèn luyện tính kiềm chế và cư xử nhã nhặn hơn với mọi người. | Cần nỗ lực hơn trong việc áp dụng bài học vào thực tế."
Ngôn ngữ,Tốt,"Đọc bài trôi chảy, viết đúng chính tả và có kĩ năng đọc hiểu tốt. | Em nắm vững kiến thức về từ và câu, vận dụng làm bài tập rất tốt. | Viết văn có hình ảnh sinh động, diễn đạt mạch lạc, đủ ý. | Đọc to, rõ ràng, lưu loát. Viết chính tả chính xác, chữ viết đẹp. | Em có vốn từ phong phú, diễn đạt câu trọn vẹn, sinh động. | Hiểu nội dung bài đọc và trả lời xuất sắc các câu hỏi. | Nắm vững kiến thức bài học; có kỹ năng viết đoạn văn tốt."
Ngôn ngữ,Đạt,"Đọc bài khá lưu loát, chữ viết tương đối rõ ràng. | Hiểu nội dung bài và thực hiện tốt các bài tập. | Em có kỹ năng nghe, nói, đọc, viết ở mức đạt yêu cầu. | Cần chú ý cách ngắt nghỉ hơi khi đọc những câu văn dài. | Em cần rèn luyện thêm kỹ năng viết đoạn văn ngắn. | Biết vận dụng các từ ngữ đã học vào việc đặt câu cơ bản."
Ngôn ngữ,Cần cố gắng,"Đọc còn đánh vần chậm, mắc nhiều lỗi chính tả. | Kĩ năng đọc hiểu văn bản còn hạn chế. | Chữ viết chưa đúng mẫu, trình bày bài chưa khoa học. | Em cần chăm chỉ đọc sách để mở rộng vốn từ. | Cần nỗ lực hơn trong việc rèn chữ viết và giữ gìn tập vở sạch đẹp. | Tốc độ viết bài còn chậm, cần rèn luyện thêm kĩ năng nghe - viết. | Cần rèn thêm các dạng bài tập đặt câu hỏi."
Tính toán,Tốt,"Tính toán thành thạo cộng, trừ, nhân, chia; giải toán có lời văn sáng tạo. | Em thành thạo các bài toán liên quan đến phân số thập phân và hỗn số. | Làm bài nhanh, kĩ năng tính toán tốt, trình bày sạch đẹp. | Nắm vững kiến thức đã học. Tính toán thành thạo, giải toán đúng. | Thông minh, có trí nhớ tốt, tính toán nhanh và chính xác."
Tính toán,Đạt,"Thực hiện được các phép tính cơ bản. | Nắm được cách giải các dạng toán theo chương trình. | Biết tóm tắt và trình bày bài toán tương đối rõ ràng. | Có ý thức trong việc rèn luyện kĩ năng tính toán."
Tính toán,Cần cố gắng,"Chưa nắm chắc kiến thức, kĩ năng tính toán còn hạn chế. | Tiếp thu bài chậm, tính toán chưa cẩn thận. | Còn hay nhầm lẫn giữa các phép tính, cần chú ý hơn. | Cần dành nhiều thời gian hơn để ôn luyện các dạng toán cơ bản. | Chú ý đặt tính thẳng cột và xác định đúng đơn vị."`;

const defaultSubjectBank = `Môn học,Mức,Nhận xét
Toán,Hoàn thành tốt,"Nắm vững kiến thức đã học. Tính toán thành thạo, giải toán đúng. | Thông minh, có trí nhớ tốt, tính toán nhanh và chính xác. | Có tư duy toán tốt, giải toán có lời văn rất sáng tạo. | Em luôn chủ động tìm tòi nhiều cách giải hay cho một bài toán. | Có kỹ năng tính toán rất tốt, nắm vững các công thức toán học. | Ham học hỏi tìm tòi để đạt kết quả tốt nội dung học tập. | Giải đúng các bài toán có lời văn. | Giỏi toán, tính nhanh thành thạo các phép tính. | Thành thạo các bài toán liên quan đến phân số thập phân và hỗn số. | Làm bài nhanh, kĩ năng tính toán tốt, trình bày sạch đẹp. Đáng khen!"
Toán,Hoàn thành,"Hiểu bài, nắm được các kiến thức cơ bản. | Thực hiện được các phép tính nhưng giải toán có lời văn còn chậm. | Nội dung môn học nắm được nhưng tính toán đôi khi nhầm lẫn. | Em cần cẩn thận hơn khi làm các bài tập nhân chia. | Nắm được kiến thức trọng tâm nhưng đôi lúc còn thụ động trong phát biểu. | Vận dụng kiến thức đã học thực hiện tốt các bài tập rèn luyện. | Bước đầu biết cách tóm tắt và trình bày bài giải."
Toán,Cần cố gắng,"Chưa nắm chắc kiến thức, kĩ năng tính toán còn hạn chế. | Tiếp thu bài chậm, tính toán chưa cẩn thận. | Chưa nắm được cách giải toán có lời văn, cần rèn luyện nhiều. | Em cần dành nhiều thời gian hơn để ôn luyện các phép tính cộng trừ. | Cần tập trung nghe giảng và tích cực làm bài tập về nhà. | Còn chủ quan khi làm bài, cần rèn tính cẩn thận và kiểm tra lại kết quả."
Tiếng Việt,Hoàn thành tốt,"Đọc to, rõ ràng, lưu loát. Viết chính tả chính xác, chữ viết đẹp. | Em có vốn từ phong phú, diễn đạt câu trọn vẹn, sinh động. | Hiểu nội dung bài đọc và trả lời xuất sắc các câu hỏi. | Có kỹ năng viết văn rất tốt, biết sử dụng các từ ngữ gợi hình gợi cảm. | Em đọc diễn cảm tốt, giọng đọc lôi cuốn người nghe. | Bài văn có ý hay, diễn đạt mạch lạc, viết câu chặt chẽ và đủ ý. | Nắm vững kiến thức về từ và câu, vận dụng làm bài tập rất tốt."
Tiếng Việt,Hoàn thành,"Đọc bài khá lưu loát, chữ viết tương đối rõ ràng. | Hiểu nội dung bài và thực hiện tốt các bài tập. | Em có kỹ năng nghe, nói, đọc, viết ở mức đạt yêu cầu. | Cần chú ý cách ngắt nghỉ hơi khi đọc những câu văn dài. | Em cần rèn luyện thêm kỹ năng viết đoạn văn ngắn. | Biết vận dụng các từ ngữ đã học vào việc đặt câu cơ bản."
Tiếng Việt,Cần cố gắng,"Đọc còn đánh vần chậm, mắc nhiều lỗi chính tả. | Kĩ năng đọc hiểu văn bản còn hạn chế. | Chữ viết chưa đúng mẫu, trình bày bài chưa khoa học. | Em cần chăm chỉ đọc sách để mở rộng vốn từ. | Cần nỗ lực hơn trong việc rèn chữ viết và giữ gìn tập vở sạch đẹp. | Tốc độ viết bài còn chậm, cần rèn luyện thêm kĩ năng nghe - viết."
Tiếng Anh,Hoàn thành tốt,"Có vốn từ vựng phong phú, phát âm chuẩn, tự tin giao tiếp. | Tiếp thu bài nhanh, đạt kết quả xuất sắc các bài tập kỹ năng. | Ngữ pháp vững, diễn đạt câu tiếng Anh lưu loát, tự nhiên. | Nghe và phản hồi tốt các tình huống giao tiếp tiếng Anh cơ bản. | Luôn hứng thú và tích cực tham gia các hoạt động ngôn ngữ."
Tiếng Anh,Hoàn thành,"Nắm được các từ vựng và cấu trúc câu cơ bản. | Thực hiện tốt các bài nghe và đọc hiểu đơn giản. | Có ý thức học tập và tham gia các hoạt động trong giờ. | Bước đầu biết áp dụng từ vựng đã học vào các ngữ cảnh thực tế."
Tiếng Anh,Cần cố gắng,"Vốn từ vựng còn hạn chế, phát âm chưa chuẩn. | Cần tập trung hơn để nắm vững cấu trúc ngữ pháp cơ bản. | Kỹ năng nghe và nói cần được rèn luyện thêm nhiều. | Cần mạnh dạn hơn khi tham gia các hoạt động giao tiếp trên lớp."
Đạo đức,Hoàn thành tốt,"Luôn thực hiện tốt quy định về đạo đức, lối sống, lễ phép với thầy cô. | Có ý thức đạo đức tốt, luôn giúp đỡ bạn bè và cư sử hòa nhã. | Gương mẫu trong các hoạt động, biết quan tâm và chia sẻ. | Xử lý tình huống đạo đức linh hoạt và phù hợp với thực tiễn. | Có ý thức rèn luyện bản thân và giữ gìn nề nếp lớp học sạch đẹp."
Đạo đức,Hoàn thành,"Có ý thức rèn luyện đạo đức, biết vâng lời thầy cô. | Biết phân biệt đúng sai và có thái độ cư sử đúng mực. | Thực hiện được các yêu cầu đạo đức trong học tập và sinh hoạt. | Biết giúp đỡ bạn bè và tham gia các hoạt động tập thể theo hướng dẫn."
Đạo đức,Cần cố gắng,"Cần chú ý hơn đến thái độ giao tiếp và cư sử với bạn bè. | Cần tự giác hơn trong việc thực hiện nội quy lớp học. | Nên rèn luyện tính kiềm chế và cư sử nhã nhặn hơn. | Cần tích cực hơn trong việc nhận lỗi và sửa lỗi khi làm sai."
Khoa học,Hoàn thành tốt,"Hiểu bài, vận dụng tốt kiến thức vào cuộc sống. Ham tìm tòi. | Chủ động nắm bắt kiến thức tốt, có vốn hiểu biết phong phú. | Có kỹ năng quan sát và thực hành thí nghiệm khoa học tốt. | Luôn say mê khám phá thế giới tự nhiên và biết bảo vệ môi trường."
Khoa học,Hoàn thành,"Nội dung kiến thức môn học đạt yêu cầu. | Nắm được kiến thức cơ bản và biết vận dụng bài học vào thực tiễn. | Biết kể tên và nhận diện các sự vật hiện tượng xung quanh. | Có ý thức giữ gìn vệ sinh và bảo vệ cảnh quan môi trường sống."
Khoa học,Cần cố gắng,"Cần tích cực chủ động trong học tập hơn. | Chưa hoàn thành kiến thức kĩ năng của môn học. | Vốn hiểu biết về tự nhiên còn hạn chế. | Cần rèn luyện thêm kỹ năng quan sát và mô tả các hiện tượng khoa học."
Lịch sử và Địa lý,Hoàn thành tốt,"Nắm vững các sự kiện lịch sử và kiến thức địa lý. Diễn đạt mạch lạc. | Có trí nhớ tốt về các cột mốc lịch sử và vị trí địa lý. | Biết liên hệ kiến thức đã học với thực tiễn hiệu quả. | Hiểu rõ mối quan hệ giữa thiên nhiên và hoạt động sản xuất của con người."
Lịch sử và Địa lý,Hoàn thành,"Hiểu và nhớ được các nội dung cơ bản của bài học. | Thực hiện tốt các bài tập thực hành trên bản đồ và sơ đồ. | Có thái độ học tập nghiêm túc, tích cực nghe giảng. | Biết cách xem lược đồ và xác định các địa danh cơ bản."
Lịch sử và Địa lý,Cần cố gắng,"Cần tập trung hơn để nắm vững các sự kiện lịch sử cơ bản. | Kỹ năng đọc bản đồ và xác định vị trí còn chưa tốt. | Cần rèn luyện thêm khả năng trình bày kiến thức. | Vốn hiểu biết về xã hội còn hạn chế, cần đọc thêm sách báo."
Tin học và Công nghệ,Hoàn thành tốt,"Sử dụng máy tính thành thạo, có tư duy công nghệ sáng tạo. | Thao tác nhanh, chính xác các phần mềm học tập. | Các sản phẩm thực hành kĩ thuật rất xuất sắc. | Biết gõ 10 ngón và gõ dấu thanh tiếng Việt thành thạo trong văn bản. | Có năng khiếu tin học, tiếp thu nhanh các lệnh thực hành trên máy."
Tin học và Công nghệ,Hoàn thành,"Biết sử dụng các thiết bị công nghệ ở mức độ cơ bản. | Thực hiện được các bài thực hành theo hướng dẫn của giáo viên. | Có ý thức giữ gìn và bảo quản các thiết bị học tập. | Biết cách mở và tắt các phần mềm học tập trên máy tính chủ động."
Tin học và Công nghệ,Cần cố gắng,"Thao tác với máy tính còn chậm, cần thực hành nhiều hơn. | Chưa tập trung trong giờ học thực hành, sản phẩm chưa hoàn thiện. | Cần chú ý hơn đến các quy tắc an toàn khi sử dụng máy tính. | Kỹ năng thao tác chuột còn lóng ngóng, cần rèn luyện thêm."
Âm nhạc,Hoàn thành tốt,"Hát đúng giai điệu, tự tin biểu diễn trước lớp. | Có năng khiếu âm nhạc, cảm nhận tiết tấu và nhịp điệu rất tốt. | Tích cực tham gia các hoạt động văn nghệ của lớp. | Thể hiện tốt sắc thái bài hát và biết phối hợp bộ gõ cơ thể. | Biết hát kết hợp múa minh họa một cách sáng tạo."
Âm nhạc,Hoàn thành,"Thuộc lời bài hát, hát tương đối đúng nhịp. | Biết kết hợp vừa hát vừa gõ đệm theo bài hát. | Có thái độ học tập vui vẻ, hòa đồng cùng các bạn. | Hát tự nhiên, giọng trong sáng và thuộc lời ca các bài đã học."
Âm nhạc,Cần cố gắng,"Cần tự tin hơn khi hát, giọng còn nhỏ. | Chưa nắm vững nhịp điệu bài hát, cần luyện tập thêm. | Cần chú ý lắng nghe giáo viên hướng dẫn phát âm. | Cần tập luyện thêm cách vỗ đệm theo phách và theo nhịp."
Mỹ thuật,Hoàn thành tốt,"Vẽ đẹp, sáng tạo, phối màu sinh động và hài hòa. | Có trí tưởng tượng phong phú, sản phẩm độc đáo. | Thể hiện tốt các kĩ thuật vẽ và tạo hình đã học. | Biết sử dụng vật liệu sẵn có để tạo ra các sản phẩm sáng tạo. | Giới thiệu sản phẩm rõ ràng, tự tin và biết chia sẻ cảm nhận."
Mỹ thuật,Hoàn thành,"Hoàn thành sản phẩm đúng thời gian và yêu cầu. | Biết cách sử dụng màu sắc cơ bản phù hợp với nội dung vẽ. | Có ý thức giữ gìn vệ sinh lớp học và đồ dùng vẽ. | Bước đầu biết cách thực hành và vận dụng kĩ thuật để tạo sản phẩm."
Mỹ thuật,Cần cố gắng,"Hình vẽ chưa rõ nét, màu sắc còn đơn điệu. | Cần tập trung hơn để hoàn thành sản phẩm đúng tiến độ. | Nên rèn luyện thêm kĩ năng sử dụng cọ và pha màu. | Cần mạnh dạn hơn trong việc trình bày ý tưởng sản phẩm của mình."
Giáo dục thể chất,Hoàn thành tốt,"Thực hiện chuẩn xác các động tác, tinh thần năng nổ. | Có thể lực tốt, nhanh nhẹn trong các hoạt động vận động. | Luôn tích cực tham gia và phối hợp tốt với đồng đội. | Thực hiện tốt vệ sinh sân tập và đảm bảo định mức vận động của bài tập."
Giáo dục thể chất,Hoàn thành,"Thực hiện đúng các động tác thể dục cơ bản. | Có ý thức tự rèn luyện thân thể và tham gia trò chơi. | Đảm bảo lượng vận động của bài tập. | Có tinh thần tự giác trong giờ học và thực hiện đúng yêu cầu giáo viên."
Giáo dục thể chất,Cần cố gắng,"Động tác chưa dứt khoát, cần tập trung quan sát giáo viên. | Cần rèn luyện thêm sự dẻo dai và sức bền. | Nên nâng cao tinh thần tự giác trong giờ học. | Thể lực còn hạn chế, cần tích cực rèn luyện thân thể thường xuyên hơn."
Tự nhiên và Xã hội,Hoàn thành tốt,"Em rất ham học hỏi, có kiến thức phong phú về thế giới tự nhiên. | Có thái độ học tập tích cực, hiểu rõ các mối quan hệ xã hội cơ bản. | Luôn say mê tìm tòi và biết vận dụng bài học vào bảo vệ môi trường. | Biết phân biệt thực vật, động vật theo môi trường sống và đặc điểm cấu tạo."
Tự nhiên và Xã hội,Hoàn thành,"Nắm vững các kiến thức cơ bản về tự nhiên và con người. | Thực hiện tốt các dự án học tập nhỏ về môi trường xung quanh. | Có ý thức giữ gìn vệ sinh và bảo vệ cảnh quan nơi ở, nơi học. | Kể tên và nhận biết được các thành viên, thế hệ trong gia đình."
Tự nhiên và Xã hội,Cần cố gắng,"Cần tích cực quan sát và tìm hiểu thêm về thế giới xung quanh. | Vốn hiểu biết xã hội còn hạn chế, cần đọc thêm sách báo. | Nên chủ động phát biểu xây dựng bài trong giờ học. | Chưa nắm chắc các kiến thức về phòng tránh tai nạn và dịch bệnh."
Hoạt động trải nghiệm,Hoàn thành tốt,"Chủ động tham gia các trải nghiệm, biết đúc kết bài học. | Có kỹ năng làm việc nhóm và giải quyết vấn đề sáng tạo. | Tích cực đóng góp ý kiến xây dựng hoạt động của lớp. | Biết lập thời gian biểu khoa học và tự chăm sóc, phục vụ bản thân tốt. | Thể hiện sự quý trọng người thân và biết bày tỏ cảm xúc tích cực."
Hoạt động trải nghiệm,Hoàn thành,"Tham gia đầy đủ các hoạt động theo hướng dẫn. | Có thái độ cầu tiến, biết lắng nghe chia sẻ của bạn bè. | Thực hiện tốt các nhiệm vụ cá nhân trong hoạt động chung. | Biết sắp xếp đồ dùng cá nhân, góc học tập ngăn nắp và gọn gàng."
Hoạt động trải nghiệm,Cần cố gắng,"Cần mạnh dạn hơn khi tham gia các hoạt động tập thể. | Còn thụ động, cần chủ động hơn trong việc đưa ra ý kiến. | Nên rèn luyện thêm kỹ năng giao tiếp và tự phục vụ. | Cần tích cực hơn trong các hoạt động lao động tập thể tại trường lớp."`;


const criteriaMapping: Record<string, string[]> = {
  'Yêu nước': ['yêu nước'],
  'Nhân ái': ['nhân ái'],
  'Chăm chỉ': ['chăm chỉ'],
  'Trung thực': ['trung thực'],
  'Trách nhiệm': ['trách nhiệm'],
  'Tự chủ và tự học': ['tự chủ', 'tự học'],
  'Giao tiếp và hợp tác': ['giao tiếp', 'hợp tác'],
  'Giải quyết vấn đề': ['giải quyết vấn đề', 'gqvđ', 'sáng tạo'],
  'Ngôn ngữ': ['ngôn ngữ'],
  'Tính toán': ['tính toán'],
  'Khoa học': ['khoa học'],
  'Thẩm mĩ': ['thẩm mĩ', 'thẩm mỹ'],
  'Thể chất': ['thể chất'],
  'Công nghệ': ['công nghệ'],
  'Tin học': ['tin học'],
  'Đạo đức': ['đạo đức']
};

const categoryMap: Record<string, string> = {
  'Tự chủ và tự học': 'chung',
  'Giao tiếp và hợp tác': 'chung',
  'Giải quyết vấn đề': 'chung',
  'Ngôn ngữ': 'dacThu',
  'Tính toán': 'dacThu',
  'Khoa học': 'dacThu',
  'Thẩm mĩ': 'dacThu',
  'Thể chất': 'dacThu',
  'Công nghệ': 'dacThu',
  'Tin học': 'dacThu',
  'Yêu nước': 'phamChat',
  'Nhân ái': 'phamChat',
  'Chăm chỉ': 'phamChat',
  'Trung thực': 'phamChat',
  'Trách nhiệm': 'phamChat',
  'Đạo đức': 'phamChat'
};

const levelMapping: Record<string, string> = {
  'T': 'Tốt',
  'Đ': 'Đạt',
  'C': 'Cần cố gắng',
  'TỐT': 'Tốt',
  'ĐẠT': 'Đạt',
  'CẦN CỐ GẮNG': 'Cần cố gắng',
  'HTT': 'Tốt',
  'H': 'Đạt',
  'CHT': 'Cần cố gắng'
};

function parseCSV(text: string): string[][] {
  const results: string[][] = [];
  let row: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        currentField += '"';
        i++; // skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(currentField);
      currentField = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && next === '\n') {
        i++;
      }
      row.push(currentField);
      if (row.length > 0 || currentField !== '') {
        results.push(row);
      }
      row = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (row.length > 0 || currentField !== '') {
    row.push(currentField);
    results.push(row);
  }

  return results.map(r => r.map(f => f.trim()));
}

interface SubjectBank {
  [subject: string]: {
    [level: string]: string[];
  };
}

export default function CompetencyApp() {
  const [activeTab, setActiveTab] = useState<'generator' | 'subjects' | 'settings'>('generator');
  
  const [commentBankText, setCommentBankText] = useState(() => {
    const saved = localStorage.getItem('competency_comment_bank');
    return saved || defaultCommentBank;
  });

  const [subjectBankText, setSubjectBankText] = useState(() => {
    const saved = localStorage.getItem('competency_subject_bank');
    return saved || defaultSubjectBank;
  });

  const [parsedBank, setParsedBank] = useState<Record<string, Record<string, string[]>>>({});
  const [parsedSubjectBank, setParsedSubjectBank] = useState<SubjectBank>({});
  
  // Settings Tab State
  const [selectedCriteria, setSelectedCriteria] = useState<string>('Yêu nước');
  const [selectedLevel, setSelectedLevel] = useState<string>('Tốt');
  const [selectedSubject, setSelectedSubject] = useState<string>('Toán');
  const [selectedSubjectLevel, setSelectedSubjectLevel] = useState<string>('Tốt');
  const [bulkSubjectComment, setBulkSubjectComment] = useState('');
  const [newSentence, setNewSentence] = useState('');
  const [editingSentenceIndex, setEditingSentenceIndex] = useState<number | null>(null);
  const [editingSentenceText, setEditingSentenceText] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [detectedCriteria, setDetectedCriteria] = useState<string[]>([]);
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  const [isBulkEditOpen, setIsBulkEditOpen] = useState(false);
  const [bulkCriteria, setBulkCriteria] = useState<string>('Yêu nước');
  const [bulkLevel, setBulkLevel] = useState('');
  const [bulkComment, setBulkComment] = useState('');
  
  const [fileName, setFileName] = useState('');
  const [statusMsg, setStatusMsg] = useState({ text: '', type: '' });
  const [gradeBlock, setGradeBlock] = useState('k12');
  const [semester, setSemester] = useState<'Học kỳ 1' | 'Học kỳ 2' | 'Cả năm'>('Học kỳ 1');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [modalSection, setModalSection] = useState<'grouped' | 'individual' | 'subjects'>('grouped');

  useEffect(() => {
    const rows = parseCSV(commentBankText);
    const bank: Record<string, Record<string, string[]>> = {};
    Object.keys(criteriaMapping).forEach(c => { bank[c] = {}; });

    rows.slice(1).forEach(row => {
      if (row.length < 3) return;
      const [criteria, level, ...commentParts] = row;
      let comment = commentParts.join(',').trim();
      
      if (comment && comment.length > 0) {
        if (comment === comment.toUpperCase()) {
          comment = comment.charAt(0).toUpperCase() + comment.slice(1).toLowerCase();
        } else {
          comment = comment.charAt(0).toUpperCase() + comment.slice(1);
        }
      }
      
      if (criteria && level && bank[criteria]) {
        if (!bank[criteria][level]) {
          bank[criteria][level] = [];
        }
        // Split by '|' to support multiple options in one row
        const variations = comment.split('|').map(v => v.trim()).filter(v => v.length > 0);
        bank[criteria][level].push(...variations);
      }
    });
    setParsedBank(bank);
    localStorage.setItem('competency_comment_bank', commentBankText);
  }, [commentBankText]);

  useEffect(() => {
    const rows = parseCSV(subjectBankText);
    const bank: SubjectBank = {};
    
    rows.slice(1).forEach(row => {
      if (row.length < 3) return;
      const [subject, level, ...commentParts] = row;
      const comment = commentParts.join(',').trim();
      if (!subject || !level || !comment) return;
      if (!bank[subject]) bank[subject] = {};
      if (!bank[subject][level]) bank[subject][level] = [];
      const variations = comment.split('|').map(v => v.trim()).filter(v => v.length > 0);
      bank[subject][level].push(...variations);
    });
    setParsedSubjectBank(bank);
    localStorage.setItem('competency_subject_bank', subjectBankText);
  }, [subjectBankText]);

  const handleUpdateBankFromParsed = (newBank: Record<string, Record<string, string[]>>) => {
    let csv = "Năng lực/Phẩm chất,Mức,Nhận xét\n";
    Object.keys(newBank).forEach(crit => {
      Object.keys(newBank[crit]).forEach(lvl => {
        newBank[crit][lvl].forEach(comment => {
          const escapedComment = comment.replace(/"/g, '""');
          csv += `${crit},${lvl},"${escapedComment}"\n`;
        });
      });
    });
    setCommentBankText(csv.trim());
  };

  const addSentence = () => {
    if (!newSentence.trim()) return;
    const newBank: Record<string, Record<string, string[]>> = { ...parsedBank };
    const critBank = { ...(newBank[selectedCriteria] || {}) };
    critBank[selectedLevel] = [...(critBank[selectedLevel] || []), newSentence.trim()];
    newBank[selectedCriteria] = critBank;
    handleUpdateBankFromParsed(newBank);
    setNewSentence('');
  };

  const deleteSentence = (critOrSub: string, lvl: string, index: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa mẫu câu này không?")) return;
    const newBank: Record<string, Record<string, string[]>> = { ...parsedBank };
    const critBank = { ...(newBank[critOrSub] || {}) };
    critBank[lvl] = (critBank[lvl] || []).filter((_, i) => i !== index);
    newBank[critOrSub] = critBank;
    handleUpdateBankFromParsed(newBank);
    if (editingSentenceIndex === index) {
      setEditingSentenceIndex(null);
      setEditingSentenceText('');
    }
  };

  const saveEditedSentence = (critOrSub: string, lvl: string, index: number) => {
    const trimmed = editingSentenceText.trim();
    if (!trimmed) return;
    const newBank: Record<string, Record<string, string[]>> = { ...parsedBank };
    const critBank = { ...(newBank[critOrSub] || {}) };
    critBank[lvl] = (critBank[lvl] || []).map((item, i) => i === index ? trimmed : item);
    newBank[critOrSub] = critBank;
    handleUpdateBankFromParsed(newBank);
    setEditingSentenceIndex(null);
    setEditingSentenceText('');
    setStatusMsg({ text: 'Đã cập nhật mẫu câu thành công!', type: 'success' });
  };

  const moveSentence = (critOrSub: string, lvl: string, index: number, direction: 'up' | 'down') => {
    const newBank: Record<string, Record<string, string[]>> = { ...parsedBank };
    const critBank = { ...(newBank[critOrSub] || {}) };
    const sentences = [...(critBank[lvl] || [])];
    if (direction === 'up' && index > 0) {
      [sentences[index], sentences[index - 1]] = [sentences[index - 1], sentences[index]];
    } else if (direction === 'down' && index < sentences.length - 1) {
      [sentences[index], sentences[index + 1]] = [sentences[index + 1], sentences[index]];
    }
    critBank[lvl] = sentences;
    newBank[critOrSub] = critBank;
    handleUpdateBankFromParsed(newBank);
  };

  const resetToDefault = () => {
    if (confirm(`Bạn có chắc chắn muốn khôi phục toàn bộ mẫu câu Năng lực & Phẩm chất về mặc định không? Các tùy chỉnh của bạn sẽ bị mất.`)) {
      setCommentBankText(defaultCommentBank);
      setEditingSentenceIndex(null);
      setEditingSentenceText('');
      setStatusMsg({ text: 'Đã khôi phục mặc định thành công!', type: 'success' });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setStudents([]);
    setDetectedCriteria([]);
    setSelectedStudentIds(new Set());
    setStatusMsg({ text: 'Đang tải và phân tích dữ liệu...', type: 'info' });
    
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "", raw: false }) as any[][];
        processDataRows(rows, worksheet);
      } catch (error) {
        setStatusMsg({ text: "Lỗi khi đọc nội dung file.", type: 'error' });
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const processDataRows = (rows: any[][], worksheet?: XLSX.WorkSheet) => {
    if (rows.length === 0) {
      setStatusMsg({ text: "File rỗng.", type: 'error' });
      return;
    }

    const normalizeCell = (val: any) =>
      String(val ?? "").replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
    const merges: XLSX.Range[] = (worksheet && worksheet['!merges']) || [];
    const getHeaderText = (r: number, c: number) => {
      const direct = normalizeCell(rows[r]?.[c]);
      if (direct) return direct;
      for (const m of merges) {
        if (m.s.r <= r && m.e.r >= r && m.s.c <= c && m.e.c >= c && c === m.s.c) {
          const top = normalizeCell(rows[m.s.r]?.[m.s.c]);
          if (top) return top;
        }
      }
      return "";
    };

    let colIndices = { name: -1, secondName: -1, studentId: -1 };
    let headerRowIdx = -1;
    let foundCriteriaCols: Record<string, number> = {};
    let dataStartIndex = -1;
    const scanLimit = Math.min(rows.length, 20);

    for (let i = 0; i < scanLimit; i++) {
      const row = rows[i] || [];
      const cols = row.map((_c, idx) => getHeaderText(i, idx).toLowerCase());
      
      cols.forEach((colStr, index) => {
        if (colStr.includes('họ và tên') || colStr.includes('họ tên') || colStr === 'tên học sinh' || colStr === 'họ đệm' || colStr === 'họ lót') {
          if (colIndices.name === -1 || colStr.includes('họ và tên') || colStr.includes('họ tên')) {
            colIndices.name = index;
            headerRowIdx = i;
          }
        }
        if (colStr === 'tên' && index !== colIndices.name) {
          colIndices.secondName = index;
        }
        if (colStr.includes('mã học sinh') || colStr.includes('mã hs') || colStr.includes('mã định danh')) {
          colIndices.studentId = index;
        }

        Object.keys(criteriaMapping).forEach(mainCriteria => {
          const keywords = criteriaMapping[mainCriteria];
          if (keywords.some(kw => colStr.includes(kw))) {
            foundCriteriaCols[mainCriteria] = index;
          }
        });
      });

      if (dataStartIndex === -1 && cols.length > 0 && cols[0] !== '' && /^\d+$/.test(cols[0])) {
        if (i > 0) dataStartIndex = i;
      }
    }

    if (colIndices.name === -1 || Object.keys(foundCriteriaCols).length === 0) {
      setStatusMsg({ text: "Không tìm thấy cột Họ Tên hoặc các cột Năng lực/Phẩm chất. Vui lòng kiểm tra file.", type: 'error' });
      return;
    }

    const startIdx = dataStartIndex !== -1 ? dataStartIndex : (headerRowIdx !== -1 ? headerRowIdx + 1 : 10);

    // Detect horizontally merged "Họ và tên" spanning 2 columns (or adjacent blank-header first name column)
    if (colIndices.secondName === -1) {
      const nextIdx = colIndices.name + 1;
      const criteriaColSet = new Set(Object.values(foundCriteriaCols));
      const nextHeader = headerRowIdx !== -1 ? getHeaderText(headerRowIdx, nextIdx) : "";
      if (!criteriaColSet.has(nextIdx) && nextHeader === "") {
        let checked = 0;
        let textCount = 0;
        for (let r = startIdx; r < Math.min(rows.length, startIdx + 25); r++) {
          const val = normalizeCell(rows[r]?.[nextIdx]);
          if (!val) continue;
          checked++;
          if (/^[\d.,/\-\s]+$/.test(val)) continue;
          if (/^(?:[THCDĐ]|HTT|CHT|HT|KĐ|Đ)$/i.test(val)) continue;
          if (val.split(/\s+/).length <= 4 && /^[\p{L}\s'-]+$/u.test(val)) textCount++;
        }
        const isMergedWithName = headerRowIdx !== -1 && merges.some(
          m => m.s.r <= headerRowIdx && m.e.r >= headerRowIdx && m.s.c === colIndices.name && m.e.c >= nextIdx
        );
        if (checked > 0 && (isMergedWithName || textCount / checked >= 0.6)) {
          colIndices.secondName = nextIdx;
        }
      }
    }

    const detectedKeys = Object.keys(foundCriteriaCols);
    setDetectedCriteria(detectedKeys);

    const results = [];
    let missingCount = 0;

    for (let i = startIdx; i < rows.length; i++) {
      const row = rows[i];
      if (!row) continue;

      const part1 = normalizeCell(row[colIndices.name]);
      const part2 = colIndices.secondName !== -1 ? normalizeCell(row[colIndices.secondName]) : "";
      const name = (part1 && part2 && part1 !== part2 && !part1.endsWith(part2))
        ? `${part1} ${part2}`
        : (part1 || part2);

      if (!name || name.toLowerCase().includes('tổng số') || name.toLowerCase().includes('trung bình')) continue;
      
      const studentId = colIndices.studentId !== -1 ? normalizeCell(row[colIndices.studentId]) : '';

      const originalGrades: Record<string, string> = {};
      const individualComments: Record<string, string> = {}; 
      const studentIndex = results.length; 
      let studentHasMissing = false;
      
      // Process competency criteria
      const randomOffset = Math.floor(Math.random() * 100);
      detectedKeys.forEach(criteria => {
        const colIdx = foundCriteriaCols[criteria];
        let rawGrade = row[colIdx] ? normalizeCell(row[colIdx]) : '';
        if (!rawGrade) {
          originalGrades[criteria] = '';
          individualComments[criteria] = '';
          if (!(gradeBlock === 'k12' && (criteria === 'Công nghệ' || criteria === 'Tin học'))) {
            studentHasMissing = true;
          }
          return;
        }

        let gradeStr = rawGrade.toUpperCase();
        originalGrades[criteria] = gradeStr;
        const level = levelMapping[gradeStr] || gradeStr;
        
        const possibleComments = parsedBank[criteria] && parsedBank[criteria][level];
        if (possibleComments && possibleComments.length > 0) {
          individualComments[criteria] = possibleComments[(studentIndex + randomOffset) % possibleComments.length];
        } else {
          let fallback = rawGrade;
          if (fallback && fallback.length > 0) {
            if (fallback === fallback.toUpperCase()) {
              fallback = fallback.charAt(0).toUpperCase() + fallback.slice(1).toLowerCase();
            } else {
              fallback = fallback.charAt(0).toUpperCase() + fallback.slice(1);
            }
          }
          individualComments[criteria] = fallback;
        }
      });

      if (studentHasMissing) missingCount++;

      results.push({
        id: `std_${i}`,
        studentId,
        name,
        originalGrades,
        individualComments,
        subjectComments: {},
        comments: generateGroupedComments(individualComments, {}, originalGrades, studentIndex)
      });
    }

    setStudents(results);
    if (missingCount > 0) {
      setStatusMsg({ text: `Đã xử lý ${results.length} học sinh. Cảnh báo: ${missingCount} HS có ô mức đánh giá bị trống (đã ẩn nhận xét ở các ô trống).`, type: 'error' });
    } else {
      setStatusMsg({ text: `Xử lý thành công! Đã quy chuẩn và đa dạng hoá lời nhận xét cho ${results.length} học sinh.`, type: 'success' });
    }
  };

  const deleteStudent = (studentId: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa học sinh này khỏi danh sách không? Dữ liệu đã chỉnh sửa sẽ bị mất.")) {
      setStudents(prev => prev.filter(std => std.id !== studentId));
      setSelectedStudentIds(prev => {
        const next = new Set(prev);
        next.delete(studentId);
        return next;
      });
    }
  };

  const toggleStudentSelection = (id: string) => {
    setSelectedStudentIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllSelection = () => {
    if (selectedStudentIds.size === students.length && students.length > 0) {
      setSelectedStudentIds(new Set());
    } else {
      setSelectedStudentIds(new Set(students.map(s => s.id)));
    }
  };

  const handleAutoGenerateGroupedComments = () => {
    if (selectedStudentIds.size === 0) {
      setStatusMsg({ text: "Vui lòng chọn ít nhất một học sinh để tạo nhận xét gộp.", type: 'error' });
      return;
    }
    
    setStudents(prev => prev.map((std, idx) => {
      if (selectedStudentIds.has(std.id)) {
        return {
          ...std,
          comments: generateGroupedComments(std.individualComments, std.subjectComments, std.originalGrades, idx + Math.floor(Math.random() * 10))
        };
      }
      return std;
    }));
    
    setStatusMsg({ text: `Đã tự động tạo nhận xét gộp cho ${selectedStudentIds.size} học sinh dựa trên các nhận xét thành phần.`, type: 'success' });
  };

  const clearAllComments = () => {
    if (window.confirm("Xóa tất cả nhận xét của tất cả học sinh đang hiển thị?")) {
      const newStudents = students.map(s => ({
        ...s,
        comments: { chung: "", dacThu: "", phamChat: "" },
        individualComments: Object.fromEntries(Object.keys(s.individualComments).map(k => [k, ""]))
      }));
      setStudents(newStudents);
      setStatusMsg({ text: "Đã xóa toàn bộ nhận xét!", type: 'info' });
    }
  };

  const clearAllData = () => {
    if (window.confirm("Xóa toàn bộ danh sách học sinh và file đã tải?")) {
      setStudents([]);
      setDetectedCriteria([]);
      setSelectedStudentIds(new Set());
      setFileName('');
      setStatusMsg({ text: "Đã xóa toàn bộ dữ liệu!", type: 'info' });
    }
  };

  const missingGradeSummary = useMemo(() => {
    const activeCriteria = detectedCriteria.filter(
      c => !(gradeBlock === 'k12' && (c === 'Công nghệ' || c === 'Tin học'))
    );
    if (activeCriteria.length === 0 || students.length === 0) {
      return { studentCount: 0, missingCells: 0 };
    }
    let studentCount = 0;
    let missingCells = 0;
    students.forEach(std => {
      let hasMissing = false;
      activeCriteria.forEach(crit => {
        if (!String(std.originalGrades?.[crit] ?? "").trim()) {
          hasMissing = true;
          missingCells++;
        }
      });
      if (hasMissing) studentCount++;
    });
    return { studentCount, missingCells };
  }, [students, detectedCriteria, gradeBlock]);

  const renderCriteriaCell = (std: any, criteria: string, gradeColorClass: string) => {
    const grade = String(std.originalGrades?.[criteria] ?? "").trim();
    const isMissing = detectedCriteria.includes(criteria) && grade === "";
    if (isMissing) {
      return (
        <td className="border border-slate-200 px-2 py-1.5 bg-amber-50/60 text-center">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
            <AlertTriangle className="w-3 h-3" />
            Chưa nhập
          </span>
        </td>
      );
    }
    return (
      <td className="border border-slate-200 px-2 py-1">
        <span className={`font-bold ${gradeColorClass} mr-1`}>({grade || "-"})</span>
        {std.individualComments[criteria]}
      </td>
    );
  };

  const handleShuffleComments = () => {
    if (selectedStudentIds.size === 0) {
      setStatusMsg({ text: "Chọn ít nhất 1 học sinh để trộn ngẫu nhiên nhận xét.", type: 'error' });
      return;
    }

    setStudents(prev => prev.map(std => {
      if (!selectedStudentIds.has(std.id)) return std;
      
      const newIndividual: Record<string, string> = { ...std.individualComments };
      Object.keys(std.originalGrades).forEach(crit => {
        const grade = String(std.originalGrades[crit] ?? "").trim();
        if (!grade) {
          newIndividual[crit] = "";
          return;
        }
        const level = levelMapping[grade] || grade;
        const options = parsedBank[crit]?.[level];
        if (options && options.length > 1) {
          // Select a random one different from current if possible
          let next = options[Math.floor(Math.random() * options.length)];
          if (next === newIndividual[crit] && options.length > 1) {
             next = options.find(o => o !== next) || next;
          }
          newIndividual[crit] = next;
        }
      });

      return {
        ...std,
        individualComments: newIndividual,
        comments: generateGroupedComments(newIndividual, std.subjectComments, std.originalGrades, Math.floor(Math.random() * 10))
      };
    }));
    setStatusMsg({ text: `Đã trộn ngẫu nhiên nhận xét cho ${selectedStudentIds.size} học sinh.`, type: 'success' });
  };

  const shuffleSubjectComment = (sub: string) => {
    if (!editingStudent) return;
    const currentComment = editingStudent.subjectComments[sub];
    const bank = parsedSubjectBank[sub];
    if (!bank) return;

    let foundLevel = "";
    let foundOptions: string[] = [];

    for (const lvl in bank) {
      if (bank[lvl].includes(currentComment)) {
        foundLevel = lvl;
        foundOptions = bank[lvl];
        break;
      }
    }

    if (foundOptions.length > 1) {
      const idx = foundOptions.indexOf(currentComment);
      const nextIdx = (idx + 1) % foundOptions.length;
      const nextComment = foundOptions[nextIdx];
      setEditingStudent((prev: any) => ({
        ...prev,
        subjectComments: { ...prev.subjectComments, [sub]: nextComment }
      }));
    } else if (foundOptions.length === 1) {
       // Only one option
    } else {
       handleSelectSubjectLevel(sub);
    }
  };

  const handleSelectSubjectLevel = (sub: string) => {
    const levels = Object.keys(parsedSubjectBank[sub] || {});
    if (levels.length === 0) {
      alert("Không có mẫu câu gợi ý cho môn này trong ngân hàng.");
      return;
    }
    const level = prompt(`Chọn mức độ (${levels.join(', ')}):`, levels[0]);
    if (level && parsedSubjectBank[sub][level]) {
      const options = parsedSubjectBank[sub][level];
      const randomComment = options[Math.floor(Math.random() * options.length)];
      setEditingStudent((prev: any) => ({
        ...prev,
        subjectComments: { ...prev.subjectComments, [sub]: randomComment }
      }));
    }
  };

  const applyBulkEdit = () => {
    let variations = bulkComment.split('|').map(v => v.trim()).filter(v => v.length > 0);
    
    // If a level is selected and no manual variations provided, use the bank
    if (bulkLevel && variations.length === 0) {
      if (bulkCriteria.startsWith('SUB:')) {
        const subName = bulkCriteria.substring(4);
        variations = parsedSubjectBank[subName]?.[bulkLevel] || [];
      } else {
        variations = parsedBank[bulkCriteria]?.[bulkLevel] || [];
      }
    }

    if (variations.length === 0 && !bulkComment.trim()) return;

    // Use a random offset for the rotation to ensure different groups get different start points
    const randomOffset = variations.length > 0 ? Math.floor(Math.random() * variations.length) : 0;

    setStudents(prev => prev.map((std, idx) => {
      if (selectedStudentIds.has(std.id)) {
        const commentToApply = variations.length > 0 
          ? variations[(idx + randomOffset) % variations.length]
          : bulkComment.trim();

        if (bulkCriteria === 'chung') {
          return { ...std, comments: { ...std.comments, chung: commentToApply } };
        }
        if (bulkCriteria === 'dacThu') {
          return { ...std, comments: { ...std.comments, dacThu: commentToApply } };
        }
        if (bulkCriteria === 'phamChat') {
          return { ...std, comments: { ...std.comments, phamChat: commentToApply } };
        }

        if (bulkCriteria.startsWith('SUB:')) {
          const updatedSubject = { ...std.subjectComments, [bulkCriteria.substring(4)]: commentToApply };
          return {
            ...std,
            subjectComments: updatedSubject,
            comments: generateGroupedComments(std.individualComments, updatedSubject, std.originalGrades, idx)
          };
        }

        const updatedIndividual = { ...std.individualComments, [bulkCriteria]: commentToApply };

        return {
          ...std,
          individualComments: updatedIndividual,
          comments: generateGroupedComments(updatedIndividual, std.subjectComments, std.originalGrades, idx)
        };
      }
      return std;
    }));
    
    setIsBulkEditOpen(false);
    setBulkComment('');
    setSelectedStudentIds(new Set());
    setStatusMsg({ text: `Đã áp dụng nhận xét cho ${selectedStudentIds.size} học sinh${variations.length > 1 ? ` (đa dạng hóa ${variations.length} mẫu)` : ''}.`, type: 'success' });
  };

  const generateGroupedComments = (
    individualComments: Record<string, string>,
    subjectComments: Record<string, string> = {},
    originalGrades: Record<string, string> = {},
    seed = 0
  ) => {
    const shortLabels: Record<string, string> = {
      'Tự chủ và tự học': 'tự chủ và tự học',
      'Giao tiếp và hợp tác': 'giao tiếp và hợp tác',
      'Giải quyết vấn đề': 'giải quyết vấn đề sáng tạo',
      'Ngôn ngữ': 'ngôn ngữ',
      'Tính toán': 'tính toán',
      'Khoa học': 'khoa học',
      'Thẩm mĩ': 'thẩm mĩ',
      'Thể chất': 'thể chất',
      'Công nghệ': 'công nghệ',
      'Tin học': 'tin học',
      'Yêu nước': 'yêu nước',
      'Nhân ái': 'nhân ái',
      'Chăm chỉ': 'chăm chỉ',
      'Trung thực': 'trung thực',
      'Trách nhiệm': 'trách nhiệm',
      'Đạo đức': 'đạo đức'
    };

    const formatList = (items: string[]) => {
      if (items.length === 0) return '';
      if (items.length === 1) return items[0];
      const hasConjunction = items.some(item => item.includes(' và '));
      if (hasConjunction || items.length > 2) return items.join(', ');
      return `${items[0]} và ${items[1]}`;
    };

    const pick = (arr: string[], offset = 0) => arr[Math.abs(seed + offset) % arr.length];

    const buckets: Record<'chung' | 'dacThu' | 'phamChat', { good: string[]; fair: string[]; poor: string[] }> = {
      chung: { good: [], fair: [], poor: [] },
      dacThu: { good: [], fair: [], poor: [] },
      phamChat: { good: [], fair: [], poor: [] }
    };

    const allCriteria = Array.from(new Set([...Object.keys(originalGrades), ...Object.keys(individualComments)]));
    allCriteria.forEach(criteria => {
      if (gradeBlock === 'k12' && (criteria === 'Công nghệ' || criteria === 'Tin học')) return;
      const cat = categoryMap[criteria] as 'chung' | 'dacThu' | 'phamChat' | undefined;
      if (!cat) return;

      const rawGrade = String(originalGrades[criteria] ?? '').trim().toUpperCase();
      const comment = String(individualComments[criteria] ?? '').trim();
      if (!rawGrade && !comment) return;

      const mappedLevel = levelMapping[rawGrade] || rawGrade;
      const label = shortLabels[criteria] || criteria.toLowerCase();

      if (mappedLevel === 'Tốt') buckets[cat].good.push(label);
      else if (mappedLevel === 'Đạt') buckets[cat].fair.push(label);
      else if (mappedLevel === 'Cần cố gắng') buckets[cat].poor.push(label);
      else if (comment.length > 2) buckets[cat].fair.push(label);
    });

    const summarizeGroup = (cat: 'chung' | 'dacThu' | 'phamChat') => {
      const { good, fair, poor } = buckets[cat];
      const total = good.length + fair.length + poor.length;
      if (total === 0) return '';

      const goodTop = good.slice(0, 3);
      const poorTop = poor.slice(0, 3);

      // 1. All Tốt
      if (fair.length === 0 && poor.length === 0) {
        if (cat === 'chung') {
          return pick([
            'Em phát huy tốt năng lực tự chủ, tự học, giao tiếp và giải quyết vấn đề sáng tạo.',
            'Em chủ động trong học tập, giao tiếp tự tin và hợp tác nhóm rất hiệu quả.',
            'Em biết tự học, phối hợp tốt với bạn bè và xử lý tình huống linh hoạt, sáng tạo.',
            'Em có năng lực chung nổi bật, luôn tự giác, mạnh dạn và sáng tạo trong học tập.'
          ]);
        }
        if (cat === 'dacThu') {
          return pick([
            'Em thể hiện tốt các năng lực đặc thù, biết vận dụng hiệu quả kiến thức vào thực tế.',
            'Em phát huy tốt năng lực chuyên môn ở các môn học và hoàn thành xuất sắc nhiệm vụ.',
            'Em có khả năng vận dụng linh hoạt các năng lực đặc thù trong học tập và thực hành.',
            'Em nắm vững và thể hiện tốt các năng lực đặc thù, có nhiều tiến bộ đáng khen.'
          ], 1);
        }
        return pick([
          'Em có phẩm chất tốt: chăm chỉ, trung thực, đoàn kết và chấp hành tốt nội quy lớp học.',
          'Em ngoan ngoãn, lễ phép, biết yêu thương bạn bè và có ý thức trách nhiệm cao.',
          'Em luôn gương mẫu trong nề nếp, chăm học, thật thà và tích cực tham gia hoạt động chung.',
          'Em rèn luyện tốt các phẩm chất, biết chia sẻ với mọi người và giữ gìn vệ sinh chung.'
        ], 2);
      }

      // 2. All Đạt
      if (good.length === 0 && poor.length === 0) {
        if (cat === 'chung') {
          return pick([
            'Em đạt các năng lực chung ở mức cơ bản, cần chủ động và mạnh dạn hơn khi hợp tác.',
            'Em bước đầu biết tự học và hợp tác nhóm, cần tích cực phát huy thêm.'
          ]);
        }
        if (cat === 'dacThu') {
          return pick([
            'Em đáp ứng yêu cầu cơ bản ở các năng lực đặc thù, cần tích cực rèn luyện thêm.',
            'Em thực hiện đạt yêu cầu các năng lực đặc thù, cần chủ động vận dụng vào thực tế.'
          ], 1);
        }
        return pick([
          'Em thực hiện đạt yêu cầu các phẩm chất, biết vâng lời thầy cô và hòa đồng với bạn bè.',
          'Em có ý thức rèn luyện phẩm chất, thực hiện tương đối đầy đủ nội quy trường lớp.'
        ], 2);
      }

      // 3. Mix of Tốt and Đạt (no Cần cố gắng)
      if (poor.length === 0) {
        const highlight = formatList(goodTop);
        if (cat === 'chung') {
          return pick([
            `Em đạt yêu cầu các năng lực chung, nổi bật về ${highlight}.`,
            `Em thể hiện tốt ${highlight}; các năng lực chung khác đạt yêu cầu.`
          ]);
        }
        if (cat === 'dacThu') {
          return pick([
            `Em đáp ứng yêu cầu các năng lực đặc thù, nổi bật về ${highlight}.`,
            `Em thể hiện tốt năng lực ${highlight}; các năng lực đặc thù khác ở mức đạt.`
          ], 1);
        }
        return pick([
          `Em rèn luyện tốt phẩm chất ${highlight}; các phẩm chất khác đạt yêu cầu.`,
          `Em ngoan ngoãn, đạt yêu cầu các phẩm chất, nổi bật ở tinh thần ${highlight}.`
        ], 2);
      }

      // 4. Has Cần cố gắng
      const needText = formatList(poorTop);
      if (good.length > 0) {
        return `Em thể hiện tốt về ${formatList(good.slice(0, 2))}, tuy nhiên cần cố gắng rèn thêm về ${needText}.`;
      }
      if (fair.length > 0) {
        return `Em đạt yêu cầu cơ bản ở các tiêu chí khác, nhưng cần nỗ lực rèn thêm về ${needText}.`;
      }
      return `Em cần cố gắng và được hỗ trợ thêm để rèn luyện về ${needText}.`;
    };

    const extraSubjects = Object.values(subjectComments)
      .map(c => String(c ?? '').trim())
      .filter(c => c.length > 2);

    const dacThuBase = summarizeGroup('dacThu');
    const dacThuMerged = [dacThuBase, ...extraSubjects].filter(Boolean).join(' ');

    return {
      chung: summarizeGroup('chung'),
      dacThu: dacThuMerged,
      phamChat: summarizeGroup('phamChat')
    };
  };

  const openEditModal = (student: any) => {
    setEditingStudent(JSON.parse(JSON.stringify(student)));
  };

  const closeEditModal = () => {
    setEditingStudent(null);
  };

  const handleEditIndividualComment = (criteria: string, value: string) => {
    if (!editingStudent) return;
    setEditingStudent((prev: any) => {
      const updatedIndividual = { ...prev.individualComments, [criteria]: value };
      return {
        ...prev,
        individualComments: updatedIndividual
      };
    });
  };



  const handleEditGroupedComment = (cat: string, value: string) => {
    setEditingStudent((prev: any) => ({
      ...prev,
      comments: { ...prev.comments, [cat]: value }
    }));
  };

  const regenerateGroupedForEditingStudent = () => {
    if (!editingStudent) return;
    const newGrouped = generateGroupedComments(
      editingStudent.individualComments,
      editingStudent.subjectComments,
      editingStudent.originalGrades,
      Math.floor(Math.random() * 10)
    );
    setEditingStudent((prev: any) => ({
      ...prev,
      comments: newGrouped
    }));
  };

  const saveEditedStudent = () => {
    setStudents(prevStudents => 
      prevStudents.map(std => std.id === editingStudent.id ? editingStudent : std)
    );
    closeEditModal();
  };

  const getWordCount = (text: string) => {
    return text?.trim() ? text.trim().split(/\s+/).length : 0;
  };

  const exportToStandardTemplateExcel = async () => {
    if (students.length === 0) return;
    try {
      let wsData = [];
      let merges = [];
      let cols = [];

      if (gradeBlock === 'k12') {
        wsData = [
          [
            "STT", "Mã học sinh", "Họ và tên ", "Học kì", 
            "Năng lực chung", "", "", "", 
            "Năng lực đặc thù", "", "", "", "", "", 
            "Phẩm chất", "", "", "", "", ""
          ],
          [
            "", "", "", "", 
            "Nhận xét về năng lực", "Tự chủ và tự học", "Giao tiếp và hợp tác", "GQVĐ và sáng tạo", 
            "Nhận xét về năng lực đặc thù", "Ngôn ngữ", "Tính toán", "Khoa học", "Thẩm mĩ", "Thể chất", 
            "Nhận xét về phẩm chất", "Yêu nước", "Nhân ái", "Chăm chỉ", "Trung thực", "Trách nhiệm"
          ]
        ];

        students.forEach((std, idx) => {
          wsData.push([
            idx + 1,
            std.studentId || "",
            std.name,
            semester, 
            std.comments.chung,
            std.individualComments["Tự chủ và tự học"] || "",
            std.individualComments["Giao tiếp và hợp tác"] || "",
            std.individualComments["Giải quyết vấn đề"] || "",
            std.comments.dacThu,
            std.individualComments["Ngôn ngữ"] || "",
            std.individualComments["Tính toán"] || "",
            std.individualComments["Khoa học"] || "",
            std.individualComments["Thẩm mĩ"] || "",
            std.individualComments["Thể chất"] || "",
            std.comments.phamChat,
            std.individualComments["Yêu nước"] || "",
            std.individualComments["Nhân ái"] || "",
            std.individualComments["Chăm chỉ"] || "",
            std.individualComments["Trung thực"] || "",
            std.individualComments["Trách nhiệm"] || ""
          ]);
        });

        merges = [
          { s: { r: 0, c: 0 }, e: { r: 1, c: 0 } },  { s: { r: 0, c: 1 }, e: { r: 1, c: 1 } }, 
          { s: { r: 0, c: 2 }, e: { r: 1, c: 2 } },  { s: { r: 0, c: 3 }, e: { r: 1, c: 3 } }, 
          { s: { r: 0, c: 4 }, e: { r: 0, c: 7 } }, 
          { s: { r: 0, c: 8 }, e: { r: 0, c: 13 } },
          { s: { r: 0, c: 14 }, e: { r: 0, c: 19 } }
        ];

        cols = [
          { wch: 5 }, { wch: 15 }, { wch: 22 }, { wch: 10 }, 
          { wch: 50 }, { wch: 25 }, { wch: 25 }, { wch: 25 },
          { wch: 50 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, 
          { wch: 50 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }
        ];

      } else {
        wsData = [
          [
            "STT", "Mã học sinh", "Họ và tên ", "Học kì", 
            "Năng lực chung", "", "", "", 
            "Năng lực đặc thù", "", "", "", "", "", "", "", 
            "Phẩm chất", "", "", "", "", ""
          ],
          [
            "", "", "", "", 
            "Nhận xét về năng lực", "Tự chủ và tự học", "Giao tiếp và hợp tác", "GQVĐ và sáng tạo", 
            "Nhận xét về năng lực đặc thù", "Ngôn ngữ", "Tính toán", "Khoa học", "Thẩm mĩ", "Thể chất", "Công nghệ", "Tin học",
            "Nhận xét về phẩm chất", "Yêu nước", "Nhân ái", "Chăm chỉ", "Trung thực", "Trách nhiệm"
          ]
        ];

        students.forEach((std, idx) => {
          wsData.push([
            idx + 1,
            std.studentId || "",
            std.name,
            semester, 
            std.comments.chung,
            std.individualComments["Tự chủ và tự học"] || "",
            std.individualComments["Giao tiếp và hợp tác"] || "",
            std.individualComments["Giải quyết vấn đề"] || "",
            std.comments.dacThu,
            std.individualComments["Ngôn ngữ"] || "",
            std.individualComments["Tính toán"] || "",
            std.individualComments["Khoa học"] || "",
            std.individualComments["Thẩm mĩ"] || "",
            std.individualComments["Thể chất"] || "",
            std.individualComments["Công nghệ"] || "",
            std.individualComments["Tin học"] || "",
            std.comments.phamChat,
            std.individualComments["Yêu nước"] || "",
            std.individualComments["Nhân ái"] || "",
            std.individualComments["Chăm chỉ"] || "",
            std.individualComments["Trung thực"] || "",
            std.individualComments["Trách nhiệm"] || ""
          ]);
        });

        merges = [
          { s: { r: 0, c: 0 }, e: { r: 1, c: 0 } },  { s: { r: 0, c: 1 }, e: { r: 1, c: 1 } }, 
          { s: { r: 0, c: 2 }, e: { r: 1, c: 2 } },  { s: { r: 0, c: 3 }, e: { r: 1, c: 3 } }, 
          { s: { r: 0, c: 4 }, e: { r: 0, c: 7 } }, 
          { s: { r: 0, c: 8 }, e: { r: 0, c: 15 } }, 
          { s: { r: 0, c: 16 }, e: { r: 0, c: 21 } } 
        ];

        cols = [
          { wch: 5 }, { wch: 15 }, { wch: 22 }, { wch: 10 }, 
          { wch: 50 }, { wch: 25 }, { wch: 25 }, { wch: 25 },
          { wch: 50 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, 
          { wch: 50 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }
        ];
      }

      const worksheet = XLSX.utils.aoa_to_sheet(wsData);
      worksheet['!merges'] = merges;
      worksheet['!cols'] = cols;

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Tong_Hop");
      

      
      const outFileName = gradeBlock === 'k12' ? "Ket_Qua_Nhan_Xet_Khoi_1_2.xlsx" : "Ket_Qua_Nhan_Xet_Khoi_3_4_5.xlsx";
      XLSX.writeFile(workbook, outFileName);
    } catch (error: any) {
      alert("Lỗi xuất file: " + error.message);
    }
  };

  return (
    <div className="flex flex-col flex-grow bg-slate-50 font-sans text-slate-800" style={{ fontFamily: "'Inter', 'Roboto', sans-serif" }}>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative flex flex-col flex-grow">
        
        {/* Header (Secondary) */}
        <div className="bg-indigo-600 p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-indigo-200" />
              Nhận xét Năng lực & Phẩm chất
            </h2>
            <p className="mt-1 text-indigo-100 text-xs">
              Tự động hóa lời phê năng lực chung, năng lực đặc thù và phẩm chất từ bảng điểm Excel.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button 
            className={`flex items-center gap-2 px-6 py-3 font-medium text-sm transition-colors ${activeTab === 'generator' ? 'bg-white text-indigo-700 border-b-2 border-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('generator')}
          >
            <Users className="w-4 h-4" />
            Tạo Nhận Xét & Xuất File
          </button>
          <button 
            className={`flex items-center gap-2 px-6 py-3 font-medium text-sm transition-colors ${activeTab === 'subjects' ? 'bg-white text-indigo-700 border-b-2 border-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('subjects')}
          >
            <BookOpen className="w-4 h-4" />
            Nhận xét môn học
          </button>
          <button 
            className={`flex items-center gap-2 px-6 py-3 font-medium text-sm transition-colors ${activeTab === 'settings' ? 'bg-white text-indigo-700 border-b-2 border-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="w-4 h-4" />
            Cấu hình Ngân hàng câu
          </button>

        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow overflow-auto">
          

          {activeTab === 'generator' && (
            <div className="space-y-6">
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg p-5 flex flex-col items-start">
                <h3 className="font-semibold text-blue-800 mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5" /> Bước 1: Chọn Khối lớp & Tải lên bảng điểm
                </h3>
                
                {/* LỰA CHỌN KHỐI LỚP & HỌC KÌ */}
                <div className="bg-white p-4 rounded-md border border-slate-200 w-full mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <label className={`flex items-center gap-3 cursor-pointer p-2 rounded ${gradeBlock === 'k12' ? 'bg-blue-50 font-semibold text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="gradeBlock" 
                        value="k12" 
                        checked={gradeBlock === 'k12'} 
                        onChange={() => setGradeBlock('k12')}
                        className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                      />
                      Khối 1, 2 (Mẫu 20 Cột)
                    </label>
                    <label className={`flex items-center gap-3 cursor-pointer p-2 rounded ${gradeBlock === 'k345' ? 'bg-blue-50 font-semibold text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="gradeBlock" 
                        value="k345" 
                        checked={gradeBlock === 'k345'} 
                        onChange={() => setGradeBlock('k345')}
                        className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                      />
                      Khối 3, 4, 5 (Có Công nghệ, Tin học)
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase whitespace-nowrap">Học kì xuất Excel:</span>
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value as 'Học kỳ 1' | 'Học kỳ 2' | 'Cả năm')}
                      className="px-3 py-2 border border-slate-300 rounded-md text-sm font-medium bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Học kỳ 1">Học kỳ 1</option>
                      <option value="Học kỳ 2">Học kỳ 2</option>
                      <option value="Cả năm">Cả năm</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-sm text-indigo-700 mb-4 bg-white p-3 rounded shadow-sm border border-indigo-100 w-full">
                  <Info className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <p><b>Lưu ý:</b> Phần mềm sẽ tự động chọn câu nhận xét khác nhau cho cùng một mức đánh giá để tránh trùng lặp 100%.</p>
                </div>
                
                <input 
                  type="file" 
                  accept=".xlsx, .xls, .csv" 
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-md font-medium text-sm flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Upload className="w-5 h-5" />
                  Chọn File Bảng Điểm Tải Lên
                </button>
                
                {statusMsg.text && (
                  <div className={`mt-4 p-3 rounded-md text-sm font-medium flex items-center gap-2 w-full ${statusMsg.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : statusMsg.type === 'info' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                    {statusMsg.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                    {statusMsg.text}
                  </div>
                )}
              </div>

              {students.length > 0 && (
                <div className="border border-slate-300 rounded-lg overflow-hidden bg-white shadow-sm flex flex-col">
                  <div className="bg-slate-50 px-4 py-4 border-b border-slate-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold text-slate-800 text-sm">
                        Bước 2: Kết quả xem trước ({students.length} học sinh)
                      </h3>
                      {missingGradeSummary.studentCount > 0 && (
                        <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 border border-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {missingGradeSummary.studentCount} HS thiếu mức đánh giá ({missingGradeSummary.missingCells} ô trống)
                        </span>
                      )}
                    </div>
                      <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center bg-white border border-red-200 rounded-md overflow-hidden shadow-sm">
                        <button 
                          onClick={clearAllComments}
                          className="px-3 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-all flex items-center gap-2 border-r border-red-100"
                          title="Xóa toàn bộ nhận xét (Giữ danh sách học sinh)"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Xóa NX</span>
                        </button>
                        <button 
                          onClick={clearAllData}
                          className="px-2 py-2.5 text-red-700 hover:bg-red-100 transition-all"
                          title="Xóa toàn bộ dữ liệu học sinh"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {selectedStudentIds.size > 0 && (
                        <>
                          <button 
                            onClick={handleShuffleComments}
                            className="bg-amber-100 text-amber-700 px-4 py-2.5 rounded-md text-xs font-bold flex items-center gap-2 hover:bg-amber-200 transition-all border border-amber-200"
                            title="Xáo trộn ngẫu nhiên các mẫu câu cho các tiêu chí của học sinh đã chọn"
                          >
                            <RotateCcw className="w-4 h-4" />
                            Xáo trộn ({selectedStudentIds.size})
                          </button>
                          <button 
                            onClick={handleAutoGenerateGroupedComments}
                            className="bg-blue-100 text-blue-700 px-4 py-2.5 rounded-md text-xs font-bold flex items-center gap-2 hover:bg-blue-200 transition-all border border-blue-200"
                            title="Tự động tổng hợp các nhận xét thành phần thành nhận xét gộp"
                          >
                            <BookOpen className="w-4 h-4" />
                            Tự tạo NX gộp ({selectedStudentIds.size})
                          </button>
                          <button 
                            onClick={() => setIsBulkEditOpen(true)}
                            className="bg-indigo-100 text-indigo-700 px-4 py-2.5 rounded-md text-xs font-bold flex items-center gap-2 hover:bg-indigo-200 transition-all border border-indigo-200"
                          >
                            <Pencil className="w-4 h-4" />
                            Sửa {selectedStudentIds.size} mục
                          </button>
                        </>
                      )}
                      <button 
                        onClick={exportToStandardTemplateExcel}
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-md text-xs font-medium flex items-center gap-2 transition-colors shadow-md"
                      >
                        <FileDown className="w-4 h-4" />
                        Xuất File Excel Kết Quả
                      </button>
                    </div>
                  </div>
                  
                  {/* BẢNG HIỂN THỊ */}
                  <div className="overflow-x-auto max-h-[500px]">
                    <table className="w-max min-w-full text-[11px] text-left text-slate-700 border-collapse">
                      <thead className="bg-slate-100 sticky top-0 z-10 shadow-sm text-center font-bold">
                        <tr>
                          <th rowSpan={2} className="border border-slate-300 px-2 py-2 w-10 bg-slate-200">
                            <input 
                              type="checkbox" 
                              checked={selectedStudentIds.size === students.length && students.length > 0}
                              onChange={toggleAllSelection}
                              className="w-4 h-4 rounded border-slate-400 text-indigo-600 focus:ring-indigo-500"
                            />
                          </th>
                          <th rowSpan={2} className="border border-slate-300 px-2 py-2 w-10 bg-slate-200">STT</th>
                          <th rowSpan={2} className="border border-slate-300 px-2 py-2 w-20 bg-slate-200">Thao tác</th>
                          <th rowSpan={2} className="border border-slate-300 px-3 py-2 w-40 bg-slate-200">Họ và tên</th>
                          
                          <th colSpan={4} className="border border-slate-300 px-2 py-2 bg-blue-100">Năng lực chung</th>
                          <th colSpan={gradeBlock === 'k12' ? 6 : 8} className="border border-slate-300 px-2 py-2 bg-green-100">Năng lực đặc thù</th>
                          <th colSpan={6} className="border border-slate-300 px-2 py-2 bg-amber-100">Phẩm chất</th>
                        </tr>
                        <tr className="text-[10px]">
                          <th className="border border-slate-300 px-2 py-1 bg-blue-50 w-48">Nhận xét gộp</th>
                          <th className="border border-slate-300 px-2 py-1 bg-blue-50 w-32">Tự chủ</th>
                          <th className="border border-slate-300 px-2 py-1 bg-blue-50 w-32">Giao tiếp</th>
                          <th className="border border-slate-300 px-2 py-1 bg-blue-50 w-32">Sáng tạo</th>
                          
                          <th className="border border-slate-300 px-2 py-1 bg-green-50 w-48">Nhận xét gộp</th>
                          <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Ngôn ngữ</th>
                          <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Tính toán</th>
                          <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Khoa học</th>
                          <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Thẩm mĩ</th>
                          <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Thể chất</th>
                          {gradeBlock === 'k345' && <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Công nghệ</th>}
                          {gradeBlock === 'k345' && <th className="border border-slate-300 px-2 py-1 bg-green-50 w-32">Tin học</th>}
                          
                          <th className="border border-slate-300 px-2 py-1 bg-amber-50 w-48">Nhận xét gộp</th>
                          <th className="border border-slate-300 px-2 py-1 bg-amber-50 w-32">Yêu nước</th>
                          <th className="border border-slate-300 px-2 py-1 bg-amber-50 w-32">Nhân ái</th>
                          <th className="border border-slate-300 px-2 py-1 bg-amber-50 w-32">Chăm chỉ</th>
                          <th className="border border-slate-300 px-2 py-1 bg-amber-50 w-32">Trung thực</th>
                          <th className="border border-slate-300 px-2 py-1 bg-amber-50 w-32">Trách nhiệm</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((std, index) => (
                          <tr key={std.id} className={cn("hover:bg-slate-50 transition-colors", selectedStudentIds.has(std.id) && "bg-indigo-50/50")}>
                            <td className="border border-slate-200 px-2 py-2 text-center">
                              <input 
                                type="checkbox" 
                                checked={selectedStudentIds.has(std.id)}
                                onChange={() => toggleStudentSelection(std.id)}
                                className="w-4 h-4 rounded border-slate-400 text-indigo-600 focus:ring-indigo-500"
                              />
                            </td>
                            <td className="border border-slate-200 px-2 py-2 text-center">{index + 1}</td>
                            <td className="border border-slate-200 px-1 py-1 text-center bg-white">
                              <div className="flex items-center justify-center gap-1">
                                <button onClick={() => openEditModal(std)} className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded" title="Sửa">
                                  <Pencil className="w-4 h-4" />
                                </button>
                                <button onClick={() => deleteStudent(std.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Xóa">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                            <td className="border border-slate-200 px-3 py-2 font-medium bg-white whitespace-nowrap">{std.name}</td>
                            
                            {/* Cột Chung */}
                            <td className="border border-slate-200 px-2 py-1 bg-blue-50/10 italic text-[10px]">{std.comments.chung}</td>
                            {renderCriteriaCell(std, "Tự chủ và tự học", "text-blue-600")}
                            {renderCriteriaCell(std, "Giao tiếp và hợp tác", "text-blue-600")}
                            {renderCriteriaCell(std, "Giải quyết vấn đề", "text-blue-600")}
                            
                            {/* Cột Đặc thù */}
                            <td className="border border-slate-200 px-2 py-1 bg-green-50/10 italic text-[10px]">{std.comments.dacThu}</td>
                            {renderCriteriaCell(std, "Ngôn ngữ", "text-green-600")}
                            {renderCriteriaCell(std, "Tính toán", "text-green-600")}
                            {renderCriteriaCell(std, "Khoa học", "text-green-600")}
                            {renderCriteriaCell(std, "Thẩm mĩ", "text-green-600")}
                            {renderCriteriaCell(std, "Thể chất", "text-green-600")}
                            {gradeBlock === 'k345' && renderCriteriaCell(std, "Công nghệ", "text-green-600")}
                            {gradeBlock === 'k345' && renderCriteriaCell(std, "Tin học", "text-green-600")}
                            
                            {/* Cột Phẩm chất */}
                            <td className="border border-slate-200 px-2 py-1 bg-amber-50/10 italic text-[10px]">{std.comments.phamChat}</td>
                            {renderCriteriaCell(std, "Yêu nước", "text-amber-600")}
                            {renderCriteriaCell(std, "Nhân ái", "text-amber-600")}
                            {renderCriteriaCell(std, "Chăm chỉ", "text-amber-600")}
                            {renderCriteriaCell(std, "Trung thực", "text-amber-600")}
                            {renderCriteriaCell(std, "Trách nhiệm", "text-amber-600")}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SUBJECTS */}
          {activeTab === 'subjects' && (
            <div className="space-y-6">
              {students.length === 0 ? (
                <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center text-slate-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                  <p className="text-sm font-semibold text-slate-700 mb-1">Chưa có danh sách học sinh</p>
                  <p className="text-xs text-slate-400">
                    Hãy tải file bảng điểm ở tab <b>Tạo Nhận Xét & Xuất File</b> trước, hoặc chuyển sang tab chính <b>Nhận xét môn học</b> ở thanh trên cùng để tạo nhận xét riêng theo file Excel từng môn.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {students.map((student) => (
                    <div key={student.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                            {student.name.split(' ').pop()?.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm">{student.name}</h4>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mã HS: {student.studentId || "—"}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setModalSection('subjects');
                            openEditModal(student);
                          }}
                          className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                          title="Thêm / sửa nhận xét môn học"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        {Object.keys(student.subjectComments || {}).length === 0 ? (
                          <p className="text-[11px] text-slate-400 italic bg-slate-50 p-3 rounded-xl border border-dashed border-slate-200 text-center">
                            Chưa có nhận xét môn học — bấm biểu tượng bút chì để thêm.
                          </p>
                        ) : (
                          Object.entries(student.subjectComments).map(([subject, comment]: [string, any]) => (
                            <div key={subject} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                              <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">{subject}</label>
                              <p className="text-[11px] text-slate-700 line-clamp-2 italic">{comment || "Chưa có nhận xét..."}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 flex flex-col flex-grow">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-yellow-50 text-yellow-800 p-4 rounded-lg text-sm border border-yellow-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-base mb-1">Quản lý ngân hàng mẫu câu</p>
                    <p>Tùy chỉnh các lời phê cho từng tiêu chí và mức độ. Dữ liệu sẽ được lưu tự động vào trình duyệt này.</p>
                  </div>
                </div>
                <button 
                  onClick={resetToDefault}
                  className="bg-white border border-yellow-300 text-yellow-700 px-4 py-2 rounded-lg hover:bg-yellow-100 transition-colors flex items-center gap-2 font-medium"
                >
                  <RotateCcw className="w-4 h-4" />
                  Khôi phục mặc định
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow">
                {/* Left: Criteria List */}
                <div className="lg:col-span-1 border border-slate-200 rounded-xl bg-white overflow-hidden flex flex-col">
                  <div className="bg-slate-50 p-3 border-b border-slate-200 font-bold text-xs uppercase tracking-wider text-slate-500">
                    Chọn Tiêu chí & Mức độ
                  </div>
                  <div className="p-4 space-y-4 overflow-y-auto">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Tiêu chí</label>
                      <select 
                        value={selectedCriteria}
                        onChange={(e) => {
                          setSelectedCriteria(e.target.value);
                          setEditingSentenceIndex(null);
                          setEditingSentenceText('');
                        }}
                        className="w-full p-2 border border-slate-300 rounded-lg text-sm bg-white"
                      >
                        {Object.keys(criteriaMapping).map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Mức đánh giá</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Tốt', 'Đạt', 'Cần cố gắng'].map(lvl => (
                          <button
                            key={lvl}
                            onClick={() => {
                              setSelectedLevel(lvl);
                              setEditingSentenceIndex(null);
                              setEditingSentenceText('');
                            }}
                            className={`px-2 py-2 rounded-lg text-xs font-bold transition-all border ${selectedLevel === lvl ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Sentences Editor */}
                <div className="lg:col-span-2 border border-slate-200 rounded-xl bg-white overflow-hidden flex flex-col">
                  <div className="bg-slate-50 p-3 border-b border-slate-200 flex justify-between items-center">
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-500">
                      Danh sách mẫu câu: {selectedCriteria} - {selectedLevel}
                    </span>
                    <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
                      {parsedBank[selectedCriteria]?.[selectedLevel]?.length || 0} câu
                    </span>
                  </div>

                  <div className="p-4 flex-grow flex flex-col overflow-hidden">
                    {/* Add New */}
                    <div className="flex gap-2 mb-4">
                      <input 
                        type="text"
                        value={newSentence}
                        onChange={(e) => setNewSentence(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addSentence()}
                        placeholder="Thêm mẫu câu mới..."
                        className="flex-grow p-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                      <button 
                        onClick={addSentence}
                        className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors flex items-center gap-2 font-bold text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Thêm
                      </button>
                    </div>

                    {/* List */}
                    <div className="flex-grow overflow-y-auto space-y-3 pr-2 custom-scrollbar p-1">
                      {parsedBank[selectedCriteria]?.[selectedLevel]?.map((sentence, idx) => {
                        const sentences = parsedBank[selectedCriteria][selectedLevel];
                        return (
                          <div key={idx} className="group flex items-start gap-4 p-4 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-200 transition-all">
                            <div className="flex flex-col gap-1 mt-0.5">
                              <button 
                                onClick={() => moveSentence(selectedCriteria, selectedLevel, idx, 'up')}
                                disabled={idx === 0}
                                className="text-slate-400 hover:text-indigo-600 disabled:opacity-20 transition-colors"
                                title="Di chuyển lên"
                              >
                                <ChevronUp size={16} />
                              </button>
                              <button 
                                onClick={() => moveSentence(selectedCriteria, selectedLevel, idx, 'down')}
                                disabled={idx === sentences.length - 1}
                                className="text-slate-400 hover:text-indigo-600 disabled:opacity-20 transition-colors"
                                title="Di chuyển xuống"
                              >
                                <ChevronDown size={16} />
                              </button>
                            </div>

                            {editingSentenceIndex === idx ? (
                              <div className="flex-grow flex flex-col gap-2">
                                <textarea
                                  value={editingSentenceText}
                                  onChange={(e) => setEditingSentenceText(e.target.value)}
                                  className="w-full p-2.5 border border-indigo-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none resize-none h-20"
                                  autoFocus
                                />
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => {
                                      setEditingSentenceIndex(null);
                                      setEditingSentenceText('');
                                    }}
                                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200"
                                  >
                                    Hủy
                                  </button>
                                  <button
                                    onClick={() => saveEditedSentence(selectedCriteria, selectedLevel, idx)}
                                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                    Lưu
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex-grow text-sm text-slate-700 leading-relaxed font-medium pt-0.5">
                                  {sentence}
                                </div>

                                <div className="flex gap-1 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                  <button
                                    onClick={() => {
                                      setEditingSentenceIndex(idx);
                                      setEditingSentenceText(sentence);
                                    }}
                                    className="text-slate-400 hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-lg"
                                    title="Chỉnh sửa mẫu câu"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={() => deleteSentence(selectedCriteria, selectedLevel, idx)}
                                    className="text-slate-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg"
                                    title="Xóa mẫu câu"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        );
                      }) || (
                        <div className="text-center py-12 text-slate-400">
                          <Info className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          <p className="text-sm">Chưa có mẫu câu nào cho mục này.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* RAW VIEW TOGGLE */}
              <div className="pt-4 border-t border-slate-200">
                <details className="group">
                  <summary className="text-xs font-bold text-slate-400 cursor-pointer hover:text-slate-600 flex items-center gap-2 uppercase tracking-widest">
                    Chế độ chỉnh sửa thô (CSV)
                  </summary>
                  <div className="mt-4">
                    <textarea
                      value={commentBankText}
                      onChange={(e) => setCommentBankText(e.target.value)}
                      className="w-full p-4 border border-slate-300 rounded-xl font-mono text-xs focus:ring-2 focus:ring-indigo-500 min-h-[200px] bg-slate-900 text-slate-300"
                      spellCheck="false"
                    />
                  </div>
                </details>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* MODAL EDIT */}
      {editingStudent && (
        <div className="fixed inset-0 bg-slate-900/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-indigo-700 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Pencil size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Chỉnh sửa hồ sơ nhận xét</h3>
                  <p className="text-indigo-200 text-xs font-medium">Học sinh: {editingStudent.name}</p>
                </div>
              </div>
              <button 
                onClick={closeEditModal} 
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-0 overflow-hidden bg-slate-50 flex-grow flex flex-col">
              
              {/* Main Tabs */}
              <div className="flex border-b border-slate-200 bg-white px-6">
                <button 
                  onClick={() => setModalSection('grouped')}
                  className={cn(
                    "py-4 px-8 flex items-center gap-3 font-bold text-sm transition-all border-b-2 -mb-[2px]",
                    modalSection === 'grouped' 
                      ? "text-indigo-700 border-indigo-700" 
                      : "text-slate-400 border-transparent hover:text-slate-600"
                  )}
                >
                  <BookOpen size={18} />
                  Nhận xét tổng hợp (Báo cáo)
                </button>
                <button 
                  onClick={() => setModalSection('individual')}
                  className={cn(
                    "py-4 px-8 flex items-center gap-2 font-bold text-sm transition-all border-b-2 -mb-[2px]",
                    modalSection === 'individual' 
                      ? "text-indigo-700 border-indigo-700" 
                      : "text-slate-400 border-transparent hover:text-slate-600"
                  )}
                >
                  <LayoutList size={18} />
                  Chi tiết từng tiêu chí
                </button>
                <button 
                  onClick={() => setModalSection('subjects')}
                  className={cn(
                    "py-4 px-8 flex items-center gap-2 font-bold text-sm transition-all border-b-2 -mb-[2px]",
                    modalSection === 'subjects' 
                      ? "text-indigo-700 border-indigo-700" 
                      : "text-slate-400 border-transparent hover:text-slate-600"
                  )}
                >
                  <BookOpen size={18} />
                  Nhận xét môn học
                </button>

              </div>

              <div className="flex-grow overflow-y-auto p-6">
                
                {/* SECTION 1: GROUPED COMMENTS */}
                {modalSection === 'grouped' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-6xl mx-auto">
                    <div className="bg-indigo-50/80 border border-indigo-100 rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                       <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                         <Info size={18} />
                       </div>
                       <div className="text-xs text-indigo-900/80 leading-relaxed py-1">
                         <span className="font-bold block text-indigo-900 mb-0.5">Hướng dẫn:</span>
                         Đây là nội dung sẽ xuất ra file báo cáo cuối cùng. Bạn có thể chỉnh sửa trực tiếp hoặc dùng nút bên dưới để tự động tạo lại từ các tiêu chí chi tiết.
                       </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {[
                        { key: 'chung', label: 'Năng lực chung', color: 'blue', icon: '✨' },
                        { key: 'dacThu', label: 'Năng lực đặc thù', color: 'green', icon: '📚' },
                        { key: 'phamChat', label: 'Phẩm chất', color: 'amber', icon: '❤️' }
                      ].map((item) => (
                        <div key={item.key} className="space-y-3">
                          <div className="flex justify-between items-center px-1">
                            <label className={cn(
                              "text-xs font-black uppercase tracking-tight flex items-center gap-2",
                              item.color === 'blue' ? 'text-blue-700' : item.color === 'green' ? 'text-green-700' : 'text-amber-700'
                            )}>
                              <span className="text-base">{item.icon}</span>
                              {item.label}
                            </label>
                            <span className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm whitespace-nowrap",
                              getWordCount(editingStudent.comments[item.key]) > 0 
                                ? (item.color === 'blue' ? "bg-blue-100 text-blue-700" : item.color === 'green' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700") 
                                : "bg-slate-200 text-slate-500"
                            )}>
                              {getWordCount(editingStudent.comments[item.key])} từ
                            </span>
                          </div>
                          <div className="relative group">
                            <textarea 
                              value={editingStudent.comments[item.key]} 
                              onChange={(e) => handleEditGroupedComment(item.key, e.target.value)} 
                              className={cn(
                                "w-full text-xs p-5 border border-slate-200 rounded-2xl h-56 focus:ring-4 outline-none transition-all shadow-sm bg-white resize-none leading-relaxed font-medium",
                                item.color === 'blue' ? 'focus:ring-blue-500/10 focus:border-blue-400' : item.color === 'green' ? 'focus:ring-green-500/10 focus:border-green-400' : 'focus:ring-amber-500/10 focus:border-amber-400'
                              )}
                              placeholder={`Nhận xét tổng hợp về ${item.label.toLowerCase()}...`}
                            />
                            <div className="absolute top-4 right-4 text-slate-300 opacity-30">
                               <Pencil size={14} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center pt-2">
                      <button 
                        onClick={regenerateGroupedForEditingStudent} 
                        className="flex items-center gap-3 px-8 py-4 bg-white text-indigo-700 text-xs font-black rounded-2xl hover:bg-indigo-50 transition-all border-2 border-indigo-200 shadow-md active:scale-95 group overflow-hidden relative"
                      >
                        <div className="absolute inset-0 bg-indigo-600/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <RotateCcw size={16} className="group-hover:rotate-180 transition-transform duration-700 relative z-10" />
                        <span className="relative z-10">TỰ ĐỘNG CẬP NHẬT TỪ CHI TIẾT TIÊU CHÍ</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* SECTION 2: INDIVIDUAL COMMENTS */}
                {modalSection === 'individual' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-7xl mx-auto space-y-8">
                    
                    {/* Categories Grouped */}
                    {[
                      { id: 'chung', label: 'Năng lực chung', color: 'blue', icon: <BookOpen size={18} /> },
                      { id: 'dacThu', label: 'Năng lực đặc thù', color: 'green', icon: <LayoutList size={18} /> },
                      { id: 'phamChat', label: 'Phẩm chất', color: 'amber', icon: <CheckCircle2 size={18} /> }
                    ].map(cat => {
                      const criteriaInCat = Object.keys(editingStudent.individualComments).filter(crit => categoryMap[crit] === cat.id);
                      if (criteriaInCat.length === 0) return null;

                      return (
                        <div key={cat.id} className="space-y-4">
                          <div className={cn(
                            "flex items-center gap-3 py-2 px-1 border-b-2",
                            cat.color === 'blue' ? 'border-blue-100 text-blue-800' : cat.color === 'green' ? 'border-green-100 text-green-800' : 'border-amber-100 text-amber-800'
                          )}>
                            <div className={cn(
                              "p-1.5 rounded-lg",
                              cat.color === 'blue' ? 'bg-blue-100' : cat.color === 'green' ? 'bg-green-100' : 'bg-amber-100'
                            )}>
                              {cat.icon}
                            </div>
                            <h4 className="font-black text-sm uppercase tracking-wider">{cat.label}</h4>
                            <div className="flex-grow h-[1px] bg-slate-100 mx-2" />
                            <span className="text-[10px] font-bold text-slate-400">{criteriaInCat.length} tiêu chí</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {criteriaInCat.map(crit => {
                              const labelColor = cat.id === 'chung' ? 'text-blue-600' : cat.id === 'dacThu' ? 'text-green-600' : 'text-amber-600';
                              const bgColor = cat.id === 'chung' ? 'bg-blue-50/50' : cat.id === 'dacThu' ? 'bg-green-50/50' : 'bg-amber-50/50';
                              
                              return (
                                <div key={crit} className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/5 transition-all flex flex-col gap-3">
                                  <div className="flex justify-between items-start gap-2">
                                    <label className={cn("text-[10px] font-black uppercase leading-tight py-0.5", labelColor)}>
                                      {crit}
                                    </label>
                                    <span className="text-[9px] px-2 py-0.5 bg-slate-100 text-slate-500 font-bold rounded-full tabular-nums">
                                      {getWordCount(editingStudent.individualComments[crit])} từ
                                    </span>
                                  </div>
                                  <textarea 
                                    value={editingStudent.individualComments[crit]} 
                                    onChange={(e) => handleEditIndividualComment(crit, e.target.value)}
                                    className={cn(
                                      "w-full text-[11px] p-3 rounded-xl h-28 resize-none outline-none transition-all leading-relaxed text-slate-700 border-2 border-transparent focus:border-indigo-100 font-medium",
                                      bgColor
                                    )}
                                    placeholder={`Nhận xét ${crit.toLowerCase()}...`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* SECTION 3: SUBJECT COMMENTS */}
                {modalSection === 'subjects' && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-5xl mx-auto space-y-6">
                    <div className="bg-indigo-50/80 border border-indigo-100 rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                       <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                         <BookOpen size={18} />
                       </div>
                       <div className="text-xs text-indigo-900/80 leading-relaxed py-1">
                         <span className="font-bold block text-indigo-900 mb-0.5">Nhận xét môn học riêng biệt:</span>
                         Bạn có thể chọn môn học từ ngân hàng và chọn mẫu câu gợi ý. Các nhận xét này sẽ được lưu riêng cho học sinh này.
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-1 border border-slate-200 rounded-2xl bg-white p-5 flex flex-col gap-4">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">Thêm mới/Chọn môn</h4>
                        
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Môn học</label>
                          <select 
                            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 bg-slate-50 font-medium"
                            onChange={(e) => {
                              let sub = e.target.value;
                              if (sub === 'CUSTOM') {
                                const customName = prompt("Nhập tên môn học mới:");
                                sub = customName ? customName.trim() : "";
                              }
                              if (sub && !editingStudent.subjectComments[sub]) {
                                setEditingStudent((prev: any) => ({
                                  ...prev,
                                  subjectComments: { ...prev.subjectComments, [sub]: "" }
                                }));
                              }
                            }}
                            value=""
                          >
                            <option value="">-- Chọn môn để thêm --</option>
                            {Object.keys(parsedSubjectBank).map(sub => (
                              <option key={sub} value={sub}>{sub}</option>
                            ))}
                            <option value="CUSTOM">-- Môn khác --</option>
                          </select>
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-100">
                           <p className="text-[10px] text-slate-400 italic">Chọn môn học ở trên để bắt đầu thêm nhận xét cho học sinh này.</p>
                        </div>
                      </div>

                      <div className="md:col-span-2 space-y-4">
                        {Object.keys(editingStudent.subjectComments || {}).length === 0 ? (
                          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center text-slate-400">
                            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-20" />
                            <p className="text-sm font-medium">Chưa có nhận xét môn học nào.</p>
                          </div>
                        ) : (
                          Object.keys(editingStudent.subjectComments).map(sub => (
                            <div key={sub} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group">
                              <div className="flex justify-between items-center mb-3">
                                <h5 className="font-black text-xs uppercase tracking-wider text-indigo-700">{sub}</h5>
                                <div className="flex items-center gap-2">
                                  {(() => {
                                    const bank = parsedSubjectBank[sub];
                                    if (!bank) return null;
                                    let foundOptions: string[] = [];
                                    for (const lvl in bank) {
                                      if (bank[lvl].includes(editingStudent.subjectComments[sub])) {
                                        foundOptions = bank[lvl];
                                        break;
                                      }
                                    }
                                    if (foundOptions.length > 1) {
                                      return (
                                        <select 
                                          value={editingStudent.subjectComments[sub]}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditingStudent((prev: any) => ({
                                              ...prev,
                                              subjectComments: { ...prev.subjectComments, [sub]: val }
                                            }));
                                          }}
                                          className="text-[9px] font-bold bg-indigo-50 text-indigo-700 border-none rounded px-2 py-1 outline-none max-w-[100px] truncate"
                                          title="Chọn mẫu câu khác cùng mức độ"
                                        >
                                          {foundOptions.map((opt, i) => (
                                            <option key={i} value={opt}>Mẫu {i+1}: {opt.substring(0, 30)}...</option>
                                          ))}
                                        </select>
                                      );
                                    }
                                    return null;
                                  })()}
                                  {parsedSubjectBank[sub] && (
                                    <button 
                                      onClick={() => shuffleSubjectComment(sub)}
                                      className="p-1.5 text-indigo-500 hover:bg-indigo-100 rounded-md transition-colors"
                                      title="Trộn ngẫu nhiên mẫu câu khác cùng mức"
                                    >
                                      <RotateCcw size={14} />
                                    </button>
                                  )}
                                  <div className="dropdown relative">
                                    <button 
                                      className="text-[10px] font-bold text-indigo-500 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded"
                                      onClick={() => handleSelectSubjectLevel(sub)}
                                    >
                                      Chọn từ ngân hàng
                                    </button>
                                  </div>
                                  <button 
                                    onClick={() => {
                                      setEditingStudent((prev: any) => {
                                        const next = { ...prev.subjectComments };
                                        delete next[sub];
                                        return { ...prev, subjectComments: next };
                                      });
                                    }}
                                    className="p-1 text-slate-300 hover:text-red-500 transition-colors"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                              <textarea 
                                value={editingStudent.subjectComments[sub]}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setEditingStudent((prev: any) => ({
                                    ...prev,
                                    subjectComments: { ...prev.subjectComments, [sub]: val }
                                  }));
                                }}
                                className="w-full text-xs p-3 border border-slate-100 rounded-xl bg-slate-50 italic text-slate-700 min-h-[80px] focus:bg-white focus:border-indigo-200 outline-none transition-all resize-none font-medium"
                                placeholder={`Nhập nhận xét cho môn ${sub}...`}
                              />
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}



              </div>
            </div>
            
            {/* Footer */}
            <div className="px-6 py-5 border-t bg-white flex flex-col sm:flex-row justify-between items-center gap-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
              <div className="flex flex-col gap-1">
                <p className="text-[10px] text-slate-500 font-bold flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  Môi trường chỉnh sửa trực tiếp
                </p>
                <p className="text-[9px] text-slate-400 italic">Dữ liệu sẽ được lưu vào bộ nhớ tạm cho đến khi bạn đóng trình duyệt.</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button 
                  onClick={closeEditModal} 
                  className="flex-1 sm:flex-none px-6 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors active:scale-95"
                >
                  Hủy bỏ
                </button>
                <button 
                  onClick={saveEditedStudent} 
                  className="flex-1 sm:flex-none px-10 py-3 bg-indigo-600 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-95 uppercase tracking-widest"
                >
                  <Save className="w-5 h-5" /> 
                  Lưu hồ sơ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL BULK EDIT */}
      {isBulkEditOpen && (
        <div className="fixed inset-0 bg-slate-900/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-indigo-700 text-white">
              <div className="flex items-center gap-3">
                <Pencil size={20} />
                <h3 className="font-bold">Chỉnh sửa hàng loạt ({selectedStudentIds.size} học sinh)</h3>
              </div>
              <button onClick={() => setIsBulkEditOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-2">Tiêu chí áp dụng</label>
                <select 
                  value={bulkCriteria}
                  onChange={(e) => {
                    setBulkCriteria(e.target.value);
                    setBulkLevel(""); // Reset level when criteria changes
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <optgroup label="Nhận xét gộp (Báo cáo)">
                    <option value="chung">Năng lực chung (Gộp)</option>
                    <option value="dacThu">Năng lực đặc thù (Gộp)</option>
                    <option value="phamChat">Phẩm chất (Gộp)</option>
                  </optgroup>
                  <optgroup label="Tiêu chí chi tiết">
                    {Object.keys(criteriaMapping).map(c => <option key={c} value={c}>{c}</option>)}
                  </optgroup>
                  <optgroup label="Môn học">
                    {Object.keys(parsedSubjectBank).map(s => <option key={s} value={`SUB:${s}`}>{s}</option>)}
                  </optgroup>
                </select>
              </div>

              {/* Variation Selector Section */}
              {!['chung', 'dacThu', 'phamChat'].includes(bulkCriteria) && (
              <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex flex-col gap-3">
                <label className="block text-[10px] font-black text-indigo-500 uppercase tracking-wider">Tự động chọn nội dung theo mức (Tránh trùng lặp)</label>
                <div className="flex flex-wrap gap-2">
                  {['Tốt', 'Đạt', 'Cần cố gắng'].map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => {
                        setBulkLevel(lvl);
                        let options: string[] = [];
                        if (bulkCriteria.startsWith('SUB:')) {
                           options = parsedSubjectBank[bulkCriteria.substring(4)]?.[lvl] || [];
                        } else {
                           options = parsedBank[bulkCriteria]?.[lvl] || [];
                        }
                        if (options.length > 0) {
                          setBulkComment(options.join(' | '));
                        } else {
                          setBulkComment('');
                        }
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                        bulkLevel === lvl 
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" 
                          : "bg-white text-indigo-600 border-indigo-200 hover:border-indigo-400"
                      )}
                    >
                      {lvl}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setBulkLevel("");
                      setBulkComment("");
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-400 border border-slate-200 hover:border-slate-300"
                  >
                    Xóa chọn
                  </button>
                </div>
                {bulkLevel && (
                  <p className="text-[10px] text-indigo-400 italic">
                    * Hệ thống sẽ tự động xoay vòng các mẫu câu khác nhau trong kho dữ liệu cho các em đã chọn (ngăn cách bởi dấu |).
                  </p>
                )}
              </div>
              )}
              
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-2">
                  {bulkLevel ? "Danh sách mẫu câu xoay vòng (ngăn cách bởi |, có thể sửa hoặc xóa để dùng tự động)" : "Nội dung nhận xét chung cho các em đã chọn"}
                </label>
                <textarea 
                  value={bulkComment}
                  onChange={(e) => setBulkComment(e.target.value)}
                  className="w-full text-sm p-4 border border-slate-200 rounded-2xl h-32 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm bg-white resize-none leading-relaxed" 
                  placeholder={bulkLevel ? "Hệ thống sẽ dùng các mẫu trong kho dữ liệu..." : "Nhập nội dung nhận xét mới..."}
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t flex justify-end gap-3">
              <button 
                onClick={() => setIsBulkEditOpen(false)} 
                className="px-5 py-2 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Hủy bỏ
              </button>
              <button 
                onClick={applyBulkEdit}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
              >
                <Save className="w-4 h-4" />
                Áp dụng cho {selectedStudentIds.size} học sinh
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Author Email */}
      <div className="py-6 text-center border-t border-slate-200 bg-white/50 backdrop-blur-sm mt-auto">
        <div className="flex flex-col items-center gap-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Hệ hỗ trợ giáo viên tiểu học
          </p>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Email của tác giả:</span>
            <a href="mailto:msontl20@gmail.com" className="text-xs font-black text-indigo-700 hover:text-indigo-800 transition-colors">
              msontl20@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
