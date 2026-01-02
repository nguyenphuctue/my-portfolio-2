
import { PortfolioData } from './types';

export const portfolioData: PortfolioData = {
  name: "Nguyễn Phúc Tuệ",
  role: "FULL STACK DEVELOPER",
  birthDate: "29/10/2001",
  gender: "Nam",
  phone: "0919032910",
  email: "tuenguyen29102001@gmail.com",
  address: "Đại Mỗ, Hà Nội",
  summary: "Tôi là một lập trình viên full stack có 2 năm kinh nghiệm trong việc phát triển các hệ thống microservice. Tôi thành thạo trong việc sử dụng Spring Boot, ReactJS và Angular để xây dựng các ứng dụng hiệu quả và dễ bảo trì. Kinh nghiệm của tôi bao gồm phát triển các hệ thống giám sát chính sách, quy hoạch và phát triển đô thị. Tôi có kỹ năng sử dụng các công cụ về bản đồ như OpenLayers, GeoServer và GeoTools để xử lý dữ liệu không gian một cách chuyên nghiệp.",
  education: [
    {
      school: "Đại học Công Nghệ - Đại học Quốc Gia Hà Nội",
      period: "9/2019 - 1/2024",
      major: "Kỹ thuật máy tính"
    }
  ],
  experience: [
    {
      company: "Công ty TNHH Jungdo UIT",
      role: "Junior - Full Stack Developer",
      period: "9/2023 - Hiện tại",
      descriptions: [
        "Xây dựng và triển khai các hệ thống với mô hình microservice, tập trung vào khả năng mở rộng và hiệu suất.",
        "Phát triển giao diện người dùng (front-end) bằng ReactJS và Angular, đảm bảo tính tương thích và trải nghiệm người dùng tối ưu.",
        "Thiết kế và triển khai mô hình ERD cho hệ thống để tối ưu hóa cấu trúc dữ liệu và quản lý thông tin hiệu quả.",
        "Xây dựng và triển khai quy trình tự động hóa CI/CD để đảm bảo sự liên tục và đáng tin cậy của các hệ thống.",
        "Đóng góp vào việc cài đặt hệ thống thông minh cho thành phố Tam Kỳ, tăng cường hạ tầng công nghệ và dịch vụ cộng đồng."
      ]
    },
    {
      company: "Công ty Giao Hàng Tiết Kiệm (GHTK)",
      role: "Intern - Backend Developer",
      period: "6/2021 - 9/2021",
      descriptions: [
        "Phát triển giao diện người dùng động bằng Vue.js, tập trung vào trải nghiệm người dùng và tích hợp các tính năng nâng cao.",
        "Xây dựng và tối ưu hóa back end bằng PHP Laravel, đảm bảo tính bảo mật và hiệu suất cho các ứng dụng web.",
        "Thiết kế và triển khai mô hình cơ sở dữ liệu đặc biệt cho hệ thống quản lý tuyển dụng, tối ưu hóa quản lý thông tin ứng viên và nhà tuyển dụng.",
        "Phát triển chatBot đa năng bằng Telegram để tự động hóa quá trình phản hồi tin nhắn, cung cấp thông tin và hỗ trợ khách hàng một cách hiệu quả."
      ]
    }
  ],
  skills: {
    frontend: ["ReactJs", "Angular", "VueJs", "Ant Design", "Primeng", "Bootstrap", "Openlayers"],
    backend: ["Spring Boot", "Spring Security", "Spring Cloud", "GeoTool", "Laravel", "Django", "MinIO", "Kafka", "Websocket"],
    database: ["Oracle", "MySQL", "SQL Server", "MongoDB"],
    devops: ["Linux", "Docker", "Jenkins", "Kubenetes", "Networking"]
  },
  awards: [
    { date: "11/2023", title: "NIPA Global Web Development Hackathon" },
    { date: "9/2023", title: "KITS Star Award in the training course" }
  ],
  projects: [
    {
      title: "UPIS Viet Nam",
      period: "1/2024 - Hiện tại",
      client: "Bộ xây dựng Việt Nam",
      teamSize: 15,
      role: "Software Engineer",
      technologies: ["ReactJS", "Spring Boot", "Oracle Database", "MinIO", "Openlayer", "Docker", "Jenkins", "Kafka", "Websocket"],
      description: "Thiết kế và xây dựng module cài đặt hệ thống, phát triển các thành phần liên quan đến tương tác với bản đồ và xử lý dữ liệu không gian, cùng việc xây dựng quy trình tự động hóa CI/CD."
    },
    {
      title: "Smart City Tam Ky",
      period: "9/2023 - 12/2023",
      client: "Thành phố Tam Kỳ, tỉnh Quảng Nam",
      teamSize: 15,
      role: "Software Engineer",
      technologies: ["Angular", "Spring Boot", "Oracle Database", "MinIO", "Leaflet", "Docker", "Jenkins"],
      description: "Phát triển và triển khai module quản lý khu công nghiệp, doanh nghiệp, đồng thời xử lý và quản lý dữ liệu không gian liên quan."
    },
    {
      title: "Quản lý tuyển dụng",
      period: "8/2021 - 9/2021",
      client: "Công ty Giao Hàng Tiết Kiệm",
      teamSize: 6,
      role: "Full Stack Developer",
      technologies: ["VueJS", "PHP Laravel", "MySQL", "Docker"],
      description: "Thiết kế cơ sở dữ liệu và phát triển cả hệ thống back-end và front-end."
    }
  ],
  interests: "Đam mê tìm hiểu những kỹ năng mới, tham gia các hoạt động thể thao và cắm trại."
};
