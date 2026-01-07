
import { Question, TypeInfo } from './types';

export const QUESTIONS: Question[] = [
  // E vs I
  { id: 1, text: "새로운 사람들과 어울리는 것에서 에너지를 얻는 편이다.", dimension: 'EI', positive: true },
  { id: 2, text: "주말에는 혼자 집에서 쉬는 것보다 밖으로 나가는 것을 선호한다.", dimension: 'EI', positive: true },
  { id: 3, text: "모임에서 대화를 주도하기보다는 주로 듣는 편이다.", dimension: 'EI', positive: false },
  { id: 4, text: "모르는 사람에게 먼저 말을 거는 것이 어렵지 않다.", dimension: 'EI', positive: true },
  { id: 5, text: "많은 사람들과 함께 있을 때보다 소수의 친한 친구와 있을 때 편안하다.", dimension: 'EI', positive: false },

  // S vs N
  { id: 6, text: "일어날 가능성이 희박한 일들에 대해 상상하는 것을 즐긴다.", dimension: 'SN', positive: false },
  { id: 7, text: "구체적이고 현실적인 정보보다는 아이디어나 영감에 더 끌린다.", dimension: 'SN', positive: false },
  { id: 8, text: "사물의 이면에 숨겨진 의미를 찾으려 노력한다.", dimension: 'SN', positive: false },
  { id: 9, text: "경험해본 적 없는 새로운 방식보다는 익숙한 방식을 선호한다.", dimension: 'SN', positive: true },
  { id: 10, text: "실제적인 사실과 세부 사항에 집중하는 편이다.", dimension: 'SN', positive: true },

  // T vs F
  { id: 11, text: "결정을 내릴 때 논리적인 분석보다는 주변 사람의 감정을 먼저 고려한다.", dimension: 'TF', positive: false },
  { id: 12, text: "감정적인 호소보다는 객관적인 근거가 있는 주장에 더 설득된다.", dimension: 'TF', positive: true },
  { id: 13, text: "다른 사람이 비판을 받으면 나도 모르게 감정이 이입되어 불편하다.", dimension: 'TF', positive: false },
  { id: 14, text: "진실을 말하는 것이 상대방의 기분을 맞춰주는 것보다 중요하다고 생각한다.", dimension: 'TF', positive: true },
  { id: 15, text: "영화나 드라마를 볼 때 등장인물의 감정에 깊이 공감하는 편이다.", dimension: 'TF', positive: false },

  // J vs P
  { id: 16, text: "계획이 변경되면 스트레스를 받는 편이다.", dimension: 'JP', positive: true },
  { id: 17, text: "마감 기한이 닥쳐야 일이 잘 되는 편이다.", dimension: 'JP', positive: false },
  { id: 18, text: "여행을 갈 때 상세한 일정을 미리 짜는 것을 좋아한다.", dimension: 'JP', positive: true },
  { id: 19, text: "정해진 규칙이나 체계보다는 자유로운 분위기를 선호한다.", dimension: 'JP', positive: false },
  { id: 20, text: "주변 환경이 항상 정리정돈되어 있어야 마음이 편하다.", dimension: 'JP', positive: true },
];

export const TYPE_MAP: Record<string, TypeInfo> = {
  'ISTJ': {
    title: '청렴결백한 논리주의자',
    subtitle: '책임감이 강하며, 현실적이고 철저합니다.',
    description: '가장 다수의 사람들이 속하는 유형으로, 실용적인 논리력과 헌신적으로 임무를 수행하는 성격입니다. 규칙을 준수하고 체계적인 환경에서 최고의 역량을 발휘합니다.',
    strengths: ['신중함', '책임감', '정직함', '인내력'],
    weaknesses: ['고집스러움', '융통성 부족', '변화에 민감', '자기 비판적']
  },
  'ISFJ': {
    title: '용감한 수호자',
    subtitle: '조용하지만 헌신적이고 따뜻합니다.',
    description: '타인을 보호하고 돕는 일에 큰 보람을 느끼며, 세심하고 사려 깊은 성격을 가지고 있습니다. 성실함의 표본으로 불리기도 합니다.',
    strengths: ['협조적', '세심함', '성실함', '충실함'],
    weaknesses: ['지나친 겸손', '감정을 억제', '과부하 우려', '변화를 거부']
  },
  'INFJ': {
    title: '선의의 옹호자',
    subtitle: '통찰력이 뛰어나며 이상주의적입니다.',
    description: '인구의 1% 미만을 차지하는 가장 희귀한 유형으로, 강한 원칙과 신념을 바탕으로 세상을 더 나은 곳으로 만들고자 노력합니다.',
    strengths: ['통찰력', '창의적', '열정적', '이타주의'],
    weaknesses: ['완벽주의', '비밀이 많음', '쉽게 지침', '지나치게 예민']
  },
  'INTJ': {
    title: '용의주도한 전략가',
    subtitle: '분석력이 뛰어나며 독립적입니다.',
    description: '지적 호기심이 많고 야망이 크며, 자신만의 원칙이 확고합니다. 비전 있는 통찰력으로 미래를 설계하는 능력이 탁월합니다.',
    strengths: ['분석력', '결단력', '독립성', '전략적'],
    weaknesses: ['오만함', '인간관계의 어려움', '지나친 비판적 시각', '냉소적']
  },
  'ISTP': {
    title: '만능 재주꾼',
    subtitle: '과묵하고 분석적이지만 적응력이 빠릅니다.',
    description: '실용적인 도구를 잘 다루며 문제 해결 능력이 뛰어납니다. 새로운 환경에 빠르게 적응하며 말보다는 행동으로 보여주는 편입니다.',
    strengths: ['현실적', '자신감', '위기 대처 능력', '적응력'],
    weaknesses: ['무심함', '쉽게 지루해함', '위험 선호', '사생활 보호 성향']
  },
  'ISFP': {
    title: '호기심 많은 예술가',
    subtitle: '온화하고 친절하며 예술적 감각이 있습니다.',
    description: '현재의 순간을 즐기며 자기만의 색깔이 뚜렷한 예술가적 기질을 가졌습니다. 타인의 감정에 민감하며 자유로운 삶을 추구합니다.',
    strengths: ['매력적', '감수성', '상상력', '열린 마음'],
    weaknesses: ['독립성 결여', '예측 불가', '쉽게 스트레스 받음', '경쟁에 약함']
  },
  'INFP': {
    title: '열정적인 중재자',
    subtitle: '부드럽고 몽상가적이며 이상주의적입니다.',
    description: '내적인 가치와 도덕성을 중시하며 세상을 따뜻하게 바라봅니다. 창의적이고 감수성이 풍부하여 자신만의 세계를 구축합니다.',
    strengths: ['공감 능력', '이상주의', '창의적', '포용력'],
    weaknesses: ['지나친 이상주의', '실용성 부족', '자기 비판', '비판에 취약']
  },
  'INTP': {
    title: '논리적인 사색가',
    subtitle: '지적 호기심이 많으며 분석적입니다.',
    description: '비논리적인 것을 싫어하며 지적 탐구에 몰입합니다. 혁신적인 아이디어를 제안하는 데 탁월하며 독립적인 연구를 선호합니다.',
    strengths: ['논리적', '상상력', '개방성', '객관성'],
    weaknesses: ['산만함', '자기 회의', '둔감함', '거만한 태도']
  },
  'ESTP': {
    title: '모험을 즐기는 사업가',
    subtitle: '활동적이고 대담하며 현실 감각이 뛰어납니다.',
    description: '직관적인 판단력과 빠른 행동력으로 눈앞의 문제를 해결합니다. 에너지가 넘치며 사교적인 성향으로 주변에 활기를 불어넣습니다.',
    strengths: ['대담함', '직설적', '사교적', '관찰력'],
    weaknesses: ['무례함', '위험 감수', '참을성 부족', '큰 그림 간과']
  },
  'ESFP': {
    title: '자유로운 영혼의 연예인',
    subtitle: '낙천적이며 분위기 메이커 역할을 합니다.',
    description: '흥이 넘치고 현재를 즐기며 타인과 어울리는 것을 좋아합니다. 즉흥적이고 창의적인 방식으로 주변 사람들에게 행복을 전달합니다.',
    strengths: ['사교적', '낙천적', '미적 감각', '대담함'],
    weaknesses: ['집중력 부족', '계획성 없음', '갈등 회피', '쉽게 지루함']
  },
  'ENFP': {
    title: '재기발랄한 활동가',
    subtitle: '상상력이 풍부하며 열정적입니다.',
    description: '새로운 가능성을 찾고 사람들과 감정적으로 교류하는 것을 좋아합니다. 긍정적인 에너지로 주변을 변화시키는 힘이 있습니다.',
    strengths: ['열정적', '창의적', '뛰어난 소통 능력', '낙천적'],
    weaknesses: ['실행력 부족', '과도한 생각', '쉽게 흥분함', '자유에 대한 갈망']
  },
  'ENTP': {
    title: '뜨거운 논쟁을 즐기는 변론가',
    subtitle: '지적 호기심이 많으며 논쟁적입니다.',
    description: '고정관념을 깨는 것을 좋아하며 혁신적인 해결책을 찾아냅니다. 두뇌 회전이 빠르고 위트가 있어 대화를 주도합니다.',
    strengths: ['지적 지식', '빠른 판단력', '독창성', '에너지'],
    weaknesses: ['무심함', '집중력 부족', '관습 무시', '지나친 비판']
  },
  'ESTJ': {
    title: '엄격한 관리자',
    subtitle: '현실적이며 추진력이 강합니다.',
    description: '질서와 규칙을 중시하며 효율적인 성과를 내는 데 집중합니다. 리더십이 뛰어나며 조직을 관리하고 체계화하는 능력이 탁월합니다.',
    strengths: ['헌신적', '의지', '정직함', '질서 유지'],
    weaknesses: ['융통성 없음', '판단하려는 경향', '감정 표현 서툼', '휴식의 어려움']
  },
  'ESFJ': {
    title: '사교적인 외교관',
    subtitle: '친절하며 동정심이 많고 협력적입니다.',
    description: '타인을 돕고 조화로운 관계를 유지하는 데 가치를 둡니다. 주변 사람들의 요구를 잘 파악하며 책임감 있게 임무를 수행합니다.',
    strengths: ['충실함', '조화로운 관계', '실용적', '책임감'],
    weaknesses: ['비판에 민감', '변화에 소극적', '타인의 시선 의식', '희생적']
  },
  'ENFJ': {
    title: '정의로운 사회운동가',
    subtitle: '카리스마가 있으며 타인을 고무시킵니다.',
    description: '사람들을 이끌고 변화를 만들어내는 열정적인 리더입니다. 뛰어난 공감 능력과 언변으로 사람들의 잠재력을 끌어냅니다.',
    strengths: ['이타주의', '카리스마', '공감 능력', '리더십'],
    weaknesses: ['과잉 의욕', '쉽게 상처받음', '우유부단', '비현실적']
  },
  'ENTJ': {
    title: '대담한 통솔자',
    subtitle: '자신감이 넘치며 전략적인 리더입니다.',
    description: '효율성을 중시하며 목표 달성을 위해 거침없이 나아갑니다. 강력한 카리스마로 조직을 통솔하고 문제를 해결하는 능력이 탁월합니다.',
    strengths: ['효율적', '자신감', '전략적', '카리스마'],
    weaknesses: ['고집', '무심함', '오만함', '참을성 부족']
  },
};
