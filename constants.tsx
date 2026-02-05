
import { AdmissionTopic } from './types';

export const NOTEBOOK_LM_URL = "https://notebooklm.google.com/notebook/5e94262c-a737-4b24-8598-f3ed40c41c74";

export const ADMISSION_TOPICS: AdmissionTopic[] = [
  {
    id: 'q1',
    category: 'policy',
    icon: '📊',
    title: '2027 의대 증원 & 지역인재',
    description: '모집 인원 규모와 비수도권 대학 선발 비중 분석',
    basePrompt: '2027학년도 의대 모집 인원 규모와 비수도권 대학의 지역인재 선발 비중에 대해 정리해줘.'
  },
  {
    id: 'q2',
    category: 'policy',
    icon: '🏥',
    title: '지역필수의사제 혜택',
    description: '선발 방식, 혜택, 10년 의무 복무 규정 상세',
    basePrompt: "2027학년도에 도입되는 '지역필수의사제' 전형의 선발 방식, 혜택, 그리고 10년 의무 복무 규정에 대해 자세히 설명해줘."
  },
  {
    id: 'q3',
    category: 'essay',
    icon: '📝',
    title: '중앙대 창의형 논술',
    description: '수능최저, 지원자격, 합격 유리한 조건 분석',
    basePrompt: "중앙대에서 신설한 '논술(창의형)' 전형의 특징(수능최저, 지원자격, 시험 시기)과 어떤 학생에게 유리한지 분석해줘."
  },
  {
    id: 'q4',
    category: 'essay',
    icon: '💯',
    title: '논술 100% 전형 대학',
    description: '내신 반영 없는 논술 위주 선발 대학 리스트',
    basePrompt: "2027학년도 의대 입시에서 학생부 반영 없이 '논술 100%'로 선발하는 주요 대학 리스트와 그 의미를 알려줘."
  },
  {
    id: 'q5',
    category: 'essay',
    icon: '💊',
    title: '약술형 논술 (가천/삼육)',
    description: '메디컬 계열 약술형 논술 신설 전형 특징',
    basePrompt: "가천대(한의예/약학)와 삼육대(약학) 등 메디컬 계열에서 신설된 논술 전형에 대해 설명해줘."
  },
  {
    id: 'q6',
    category: 'strategy',
    icon: '🎓',
    title: '고3 단기 전략',
    description: '현역 고3을 위한 맞춤형 수시/정시 공략',
    basePrompt: "현재 고3 학생입니다. 2027학년도 의대 입시를 위해 중앙대 창의형 논술과 논술 100% 전형을 어떻게 공략해야 할까요."
  },
  {
    id: 'q7',
    category: 'strategy',
    icon: '📅',
    title: '고2 2028 대비법',
    description: '수학 범위 학습 및 수능 최저 목표 설정 가이드',
    basePrompt: "현재 고2 학생입니다. 2028학년도 의대 입시를 위해 수학 범위 학습과 수능 최저 목표를 어떻게 잡아야 할까요."
  },
  {
    id: 'q8',
    category: 'info',
    icon: '👨‍🏫',
    title: '강사진 & 수업 특징',
    description: '의학계열 전문반 강사진 및 1:1 첨삭 시스템',
    basePrompt: "한박사논술 의학계열 전문반의 강사진 구성(출신 대학)과 1:1 개별 첨삭 등 수업 특징에 대해 알려줘."
  }
];
