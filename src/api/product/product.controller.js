export default [
  /**
   * --------------------------------------
   * (GET) 상품 목록 조회
   * --------------------------------------
   */
  {
    path: "/products",
    method: "get",
    middleware: [],
    controller: async (req, res, next) => {
      console.log("-------------------------");
      console.log("상품목록 조회 ( GET )");
      console.log("-------------------------");
      const resultData = [
        {
          id: 0,
          imgs: "https://img.kr.gcp-karroter.net/origin/article/202511/e04184f806ae9ef169f0d15ebe70e7457026ce260e628bb3c632531f243f4b79_0.webp?f=webp&q=95&s=720x720&t=inside",
          title: "휩드 디스커버리 키트",
          price: "180,000",
          area: "잠실동",
          days: "17일전",
        },
        {
          id: 1,
          imgs: "https://img.kr.gcp-karroter.net/origin/article/202602/1124b736d617d18984c1b3c441443b284132be36c0b174fe048c795dcf3fd521_0.webp?f=webp&q=95&s=720x720&t=inside",
          title: "스타벅스 텀블러",
          price: "80,000",
          area: "우동",
          days: "2일전",
        },
        {
          id: 2,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "상의 티셔츠",
          price: "50,000",
          area: "송정동",
          days: "1일전",
        },
        {
          id: 3,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "아이폰 13 프로",
          price: "650,000",
          area: "역삼동",
          days: "3일전",
        },
        {
          id: 4,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "나이키 에어맥스",
          price: "120,000",
          area: "삼성동",
          days: "5일전",
        },
        {
          id: 5,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "무선 이어폰",
          price: "45,000",
          area: "강남구",
          days: "1일전",
        },
        {
          id: 6,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "책상 스탠드",
          price: "35,000",
          area: "분당동",
          days: "4일전",
        },
        {
          id: 7,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "가죽 백팩",
          price: "150,000",
          area: "서초동",
          days: "6일전",
        },
        {
          id: 8,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "캠핑 의자",
          price: "28,000",
          area: "일원동",
          days: "2일전",
        },
        {
          id: 9,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "플레이스테이션5",
          price: "480,000",
          area: "대치동",
          days: "8일전",
        },
        {
          id: 10,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "전기포트",
          price: "25,000",
          area: "수서동",
          days: "3일전",
        },
        {
          id: 11,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "겨울 패딩",
          price: "95,000",
          area: "청담동",
          days: "7일전",
        },
        {
          id: 12,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "커피 머신",
          price: "210,000",
          area: "논현동",
          days: "5일전",
        },
        {
          id: 13,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "운동화 컬렉션",
          price: "300,000",
          area: "압구정동",
          days: "10일전",
        },
        {
          id: 14,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "아이패드 프로",
          price: "850,000",
          area: "도곡동",
          days: "4일전",
        },
        {
          id: 15,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "식탁 세트",
          price: "180,000",
          area: "개포동",
          days: "12일전",
        },
        {
          id: 16,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "에어프라이어",
          price: "68,000",
          area: "양재동",
          days: "1일전",
        },
        {
          id: 17,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "골프채 세트",
          price: "520,000",
          area: "방배동",
          days: "9일전",
        },
        {
          id: 18,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "로봇청소기",
          price: "340,000",
          area: "반포동",
          days: "6일전",
        },
        {
          id: 19,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "캐논 카메라",
          price: "720,000",
          area: "신사동",
          days: "11일전",
        },
        {
          id: 20,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "블루투스 스피커",
          price: "55,000",
          area: "삼전동",
          days: "2일전",
        },
        {
          id: 21,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "자전거 MTB",
          price: "280,000",
          area: "개포동",
          days: "8일전",
        },
        {
          id: 22,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "선풍기",
          price: "42,000",
          area: "수내동",
          days: "3일전",
        },
        {
          id: 23,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "명품 지갑",
          price: "380,000",
          area: "정자동",
          days: "5일전",
        },
        {
          id: 24,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "게이밍 키보드",
          price: "135,000",
          area: "서현동",
          days: "4일전",
        },
        {
          id: 25,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "스마트워치",
          price: "195,000",
          area: "야탑동",
          days: "7일전",
        },
        {
          id: 26,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "전자렌지",
          price: "88,000",
          area: "이매동",
          days: "1일전",
        },
        {
          id: 27,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "노트북 거치대",
          price: "32,000",
          area: "판교동",
          days: "6일전",
        },
        {
          id: 28,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "캠핑 테이블",
          price: "75,000",
          area: "백현동",
          days: "9일전",
        },
        {
          id: 29,
          imgs: "https://i.pinimg.com/236x/e6/86/1e/e6861e0a7be7c41a968054cc1b8d32fa.jpg",
          title: "헬스 아령 세트",
          price: "110,000",
          area: "금곡동",
          days: "3일전",
        },
      ];

      return res.status(200).json({
        resultMessage: "DB에서 조회한것과 동일하다고 생각하기.",
        resultData,
      });
    },
  },

  /**
   * --------------------------------------
   * (GET) 상품 상제 조회
   * --------------------------------------
   */
  {
    path: "/products/detail",
    method: "get",
    middleware: [],
    controller: async (req, res, next) => {
      console.log("-------------------------");
      console.log("상품상세 조회 ( GET )");
      console.log("-------------------------");
      const resultData = {
        imgs1:
          "https://img.kr.gcp-karroter.net/origin/article/202511/e04184f806ae9ef169f0d15ebe70e7457026ce260e628bb3c632531f243f4b79_0.webp?f=webp&q=95&s=720x720&t=inside",
        profile:
          "https://news.samsungdisplay.com/wp-content/uploads/2018/08/8.jpg",
        names: "녹차굿",
        area: "서울시 송파구 잠실동",
        title: "휩드 디스커버리 키트",
        category: "생활가전",
        days: "10일전",
        price: "180,000",
        contents:
          "새제품으로 드립니다.세인트스코트 블랙 토트백과 미니백 세트입니다. 가볍고 실용적인 디자인으로 데일리백으로 좋아요. 미니백은 탈부착 가능합니다. 깔끔한 디자인이라 데일리로 들기 좋아요 ",
        msg: 1,
        heart: 4,
        read: 86,
        goapp: "당근 앱에서 보기",
      };

      return res.status(200).json({
        resultMessage:
          "상세조회는 특정한 항목 1개를 조회하는것이기 때문에 배열이아니라 객체를 리턴함.",
        resultData,
      });
    },
  },
];
