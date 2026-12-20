// 포지션 선택 화면의 범주. 포지션 자체에는 범주가 없어서, 화면에서 이름(대소문자 무시)으로 범주에 묶는다.
// 어느 범주에도 없는 포지션(디자이너, 관리자가 나중에 추가한 것 등)은 "기타"로 보여 준다
export const POSITION_CATEGORIES: { name: string; positions: string[] }[] = [
  {
    name: "서비스·애플리케이션 개발",
    positions: ["프론트엔드", "백엔드", "풀스택", "모바일 앱", "웹 퍼블리셔", "게임 개발", "임베디드·시스템", "블록체인"],
  },
  {
    name: "데이터·AI",
    positions: ["데이터 엔지니어", "데이터 사이언티스트", "AI/ML 엔지니어", "LLM/AI 에이전트", "BI 엔지니어"],
  },
  {
    name: "인프라·DB·보안",
    positions: ["DevOps", "SRE", "네트워크 엔지니어", "DBA", "정보보안"],
  },
  {
    name: "설계·품질·프로젝트",
    positions: ["아키텍트", "QA/SDET", "PM/PL"],
  },
];
