// ==================== Exercise Data ====================
const exerciseData = {
    chest: {
        name: "대흉근 (Pectoralis Major)",
        exercises: [
            {
                name: "벤치 프레스 (Bench Press)",
                target: "대흉근 중부, 전면 삼각근, 삼두근",
                desc: "평평한 벤치에 등을 대고 누워 바벨을 가슴 위로 들어올립니다. 바벨을 천천히 가슴 중앙(유두 라인)까지 내린 뒤, 호흡을 내쉬며 팔꿈치를 펴서 밀어 올립니다. 견갑골(날개뼈)을 모아 등에 아치를 유지하고, 발은 바닥에 단단히 고정하세요.",
                sets: "4세트 × 8~12회",
                anim: "press"
            },
            {
                name: "푸시업 (Push-up)",
                target: "대흉근, 전면 삼각근, 삼두근, 코어",
                desc: "양손을 어깨너비보다 약간 넓게 짚고 엎드립니다. 몸 전체를 일직선으로 유지한 채 팔꿈치를 굽혀 가슴이 바닥에 거의 닿을 때까지 내려갑니다. 코어에 힘을 주고 호흡을 내쉬며 밀어 올립니다. 엉덩이가 처지거나 올라가지 않도록 주의하세요.",
                sets: "3세트 × 15~20회",
                anim: "press"
            },
            {
                name: "덤벨 플라이 (Dumbbell Fly)",
                target: "대흉근 내측/외측, 전면 삼각근",
                desc: "벤치에 누워 양손에 덤벨을 들고 팔을 위로 뻗습니다. 팔꿈치를 살짝 굽힌 상태를 유지하면서 양팔을 좌우로 천천히 벌립니다. 가슴이 충분히 늘어나는 느낌이 들면 다시 호를 그리듯 모아줍니다. 무게보다 가슴의 스트레칭 느낌에 집중하세요.",
                sets: "3세트 × 12~15회",
                anim: "raise"
            },
            {
                name: "인클라인 벤치 프레스 (Incline Bench Press)",
                target: "대흉근 상부, 전면 삼각근",
                desc: "벤치를 30~45도 경사로 세우고 눕습니다. 바벨을 쇄골 바로 아래 쪽으로 내렸다가 밀어 올립니다. 일반 벤치프레스보다 가슴 윗부분(쇄골부)에 자극이 집중됩니다. 팔꿈치 각도를 약 75도로 유지하면 어깨 부담이 줄어듭니다.",
                sets: "4세트 × 8~10회",
                anim: "press"
            }
        ]
    },
    back: {
        name: "광배근 / 승모근 (Latissimus Dorsi / Trapezius)",
        exercises: [
            {
                name: "풀업 (Pull-up)",
                target: "광배근, 대원근, 이두근, 전완근",
                desc: "철봉을 어깨너비보다 약간 넓게 오버그립(손등이 보이게)으로 잡습니다. 팔꿈치를 옆구리 쪽으로 당기는 느낌으로 몸을 위로 끌어올려 턱이 바 위로 올라가도록 합니다. 등 근육의 수축을 느끼며 천천히 내려옵니다. 반동(키핑)을 사용하지 않는 것이 중요합니다.",
                sets: "4세트 × 6~12회",
                anim: "pull"
            },
            {
                name: "바벨 로우 (Barbell Row)",
                target: "광배근, 승모근 중·하부, 능형근, 이두근",
                desc: "바벨을 어깨너비로 잡고 상체를 약 45도로 숙입니다. 허리는 자연스러운 아치를 유지하고, 바벨을 배꼽 방향으로 당깁니다. 견갑골을 모으는 느낌으로 등 근육을 수축시킨 뒤 천천히 내립니다. 허리가 둥글게 말리지 않도록 코어에 힘을 유지하세요.",
                sets: "4세트 × 8~12회",
                anim: "pull"
            },
            {
                name: "랫 풀다운 (Lat Pulldown)",
                target: "광배근, 대원근, 이두근",
                desc: "랫 풀다운 머신에 앉아 바를 넓게 잡습니다. 가슴을 내밀고 상체를 약간 뒤로 젖힌 뒤, 바를 가슴 윗부분(쇄골)까지 당깁니다. 팔꿈치를 아래·뒤쪽으로 끌어내린다는 느낌으로 수행하세요. 팔이 아닌 등으로 당기는 의식이 중요합니다.",
                sets: "3세트 × 10~12회",
                anim: "pull"
            },
            {
                name: "데드리프트 (Deadlift)",
                target: "척추기립근, 광배근, 대둔근, 햄스트링, 승모근",
                desc: "바벨 앞에 서서 발을 어깨너비로 벌립니다. 엉덩이를 뒤로 빼며 상체를 숙여 바벨을 잡습니다. 가슴을 펴고 허리의 자연스러운 곡선을 유지한 채, 다리와 엉덩이 힘으로 바벨을 들어올리며 완전히 일어섭니다. 바벨이 몸에 가깝게 이동하도록 합니다.",
                sets: "4세트 × 5~8회",
                anim: "deadlift"
            }
        ]
    },
    deltoid_front: {
        name: "삼각근 (Deltoid - 전면/측면/후면)",
        exercises: [
            {
                name: "오버헤드 프레스 (Overhead Press)",
                target: "전면 삼각근, 측면 삼각근, 삼두근",
                desc: "바벨을 쇄골 높이에서 어깨너비로 잡고 서서 머리 위로 밀어 올립니다. 코어에 힘을 주어 허리가 과도하게 젖혀지지 않도록 합니다. 바벨이 이마를 지날 때 머리를 살짝 뒤로 빼고, 완전히 올린 뒤 머리를 앞으로 내밀어 바벨이 머리 바로 위에 오도록 합니다.",
                sets: "4세트 × 6~10회",
                anim: "press"
            },
            {
                name: "사이드 레터럴 레이즈 (Side Lateral Raise)",
                target: "측면 삼각근",
                desc: "양손에 덤벨을 들고 서서 팔꿈치를 약간 굽힌 상태로 양팔을 옆으로 들어올립니다. 어깨 높이까지 올린 뒤 1~2초 멈추고 천천히 내립니다. 새끼손가락이 살짝 위를 향하도록(물 따르는 자세) 회전하면 측면 삼각근 자극이 극대화됩니다. 반동을 사용하지 마세요.",
                sets: "4세트 × 12~15회",
                anim: "raise"
            },
            {
                name: "페이스 풀 (Face Pull)",
                target: "후면 삼각근, 능형근, 회전근개",
                desc: "케이블 머신에 로프를 연결하고 높은 위치에서 시작합니다. 로프를 양손으로 잡고 얼굴 쪽으로 당기면서 양 손을 바깥으로 벌립니다. 어깨 뒤쪽과 날개뼈 사이의 수축을 느끼세요. 어깨 건강과 자세 교정에 매우 중요한 운동입니다.",
                sets: "3세트 × 15~20회",
                anim: "pull"
            },
            {
                name: "프론트 레이즈 (Front Raise)",
                target: "전면 삼각근",
                desc: "양손에 덤벨을 들고 허벅지 앞에 위치시킵니다. 팔꿈치를 살짝 구부린 상태에서 팔을 앞으로 들어올려 어깨 높이까지 가져갑니다. 정점에서 1초간 정지 후 천천히 내립니다. 양팔을 번갈아가며 수행해도 좋습니다.",
                sets: "3세트 × 12~15회",
                anim: "raise"
            }
        ]
    },
    biceps: {
        name: "상완 이두근 (Biceps Brachii)",
        exercises: [
            {
                name: "바벨 컬 (Barbell Curl)",
                target: "상완 이두근 장두/단두",
                desc: "바벨을 어깨너비로 언더그립(손바닥이 위를 향하게)으로 잡고 섭니다. 팔꿈치를 몸통 옆에 고정한 채, 전완만 움직여 바벨을 어깨 높이까지 올립니다. 정점에서 이두근을 꽉 쥐어짜듯 수축한 뒤 3초 정도에 걸쳐 천천히 내립니다. 상체 반동을 사용하지 마세요.",
                sets: "4세트 × 8~12회",
                anim: "curl"
            },
            {
                name: "덤벨 컬 (Dumbbell Curl)",
                target: "상완 이두근 장두/단두",
                desc: "양손에 덤벨을 들고 서서 팔꿈치를 옆구리에 고정합니다. 손바닥이 위를 향하도록 회전(수피네이션)하면서 덤벨을 올립니다. 한쪽씩 번갈아 하면 코어 안정성도 향상됩니다. 양팔 동시 수행 시 더 큰 무게를 사용할 수 있습니다.",
                sets: "3세트 × 10~12회",
                anim: "curl"
            },
            {
                name: "해머 컬 (Hammer Curl)",
                target: "상완근, 상완요골근 (팔뚝 두께 발달)",
                desc: "덤벨을 손바닥이 안쪽을 향하는 중립 그립으로 잡습니다. 팔꿈치를 고정한 채 덤벨을 어깨 방향으로 올립니다. 일반 컬과 달리 전완근과 상완근에 더 큰 자극이 가해져 팔 전체의 두께감을 키우는 데 효과적입니다.",
                sets: "3세트 × 10~12회",
                anim: "curl"
            },
            {
                name: "프리처 컬 (Preacher Curl)",
                target: "상완 이두근 단두 (하부 집중)",
                desc: "프리처 벤치에 팔 뒤쪽(삼두)을 밀착시키고 EZ바 또는 덤벨을 잡습니다. 팔꿈치가 완전히 고정되어 있어 치팅(반동)이 불가능하므로 이두근에 순수한 자극이 집중됩니다. 팔을 완전히 편 상태에서 시작하여 수축까지 전 가동범위를 사용하세요.",
                sets: "3세트 × 10~12회",
                anim: "curl"
            }
        ]
    },
    triceps: {
        name: "상완 삼두근 (Triceps Brachii)",
        exercises: [
            {
                name: "트라이셉스 익스텐션 (Triceps Extension)",
                target: "상완 삼두근 장두/내측두/외측두",
                desc: "벤치에 앉거나 서서 양손으로 덤벨 하나를 머리 뒤로 들어올립니다. 팔꿈치를 귀 옆에 고정한 채, 전완만 움직여 덤벨을 머리 뒤로 내렸다가 다시 팔을 완전히 펴서 올립니다. 삼두근의 장두가 가장 크게 늘어나는 운동으로, 팔 뒷면 볼륨에 효과적입니다.",
                sets: "3세트 × 10~12회",
                anim: "press"
            },
            {
                name: "딥스 (Dips)",
                target: "삼두근, 대흉근 하부, 전면 삼각근",
                desc: "평행봉을 잡고 팔을 펴서 몸을 지탱합니다. 팔꿈치를 뒤로 굽히며 몸을 아래로 내립니다(팔꿈치 90도까지). 상체를 세우면 삼두근 위주, 앞으로 기울이면 가슴 위주의 자극이 됩니다. 어깨가 귀 아래로 내려가지 않도록 주의하세요.",
                sets: "3세트 × 8~12회",
                anim: "pull"
            },
            {
                name: "케이블 푸시다운 (Cable Pushdown)",
                target: "삼두근 외측두/내측두",
                desc: "케이블 머신 위쪽에 바 또는 로프를 부착합니다. 팔꿈치를 옆구리에 고정하고, 전완을 아래로 밀어 팔을 완전히 펴줍니다. 정점에서 1초간 삼두근을 강하게 수축시킨 뒤 천천히 되돌립니다. 로프를 사용하면 바깥으로 벌리는 동작을 추가하여 수축감을 높일 수 있습니다.",
                sets: "3세트 × 12~15회",
                anim: "press"
            }
        ]
    },
    forearm: {
        name: "전완근 (Forearm Muscles)",
        exercises: [
            {
                name: "리스트 컬 (Wrist Curl)",
                target: "전완 굴근군 (손목 안쪽)",
                desc: "벤치 끝에 전완을 올려놓고 손목만 바깥으로 내민 상태에서 바벨이나 덤벨을 잡습니다. 손목을 아래로 내렸다가 위로 말아 올립니다. 고중량보다는 저중량·고반복으로 근지구력을 기르는 것이 효과적입니다. 그립 강화에도 도움이 됩니다.",
                sets: "3세트 × 15~20회",
                anim: "curl"
            },
            {
                name: "리버스 리스트 컬 (Reverse Wrist Curl)",
                target: "전완 신근군 (손목 바깥쪽)",
                desc: "리스트 컬과 반대로 손등이 위를 향하게 잡고 수행합니다. 전완 바깥쪽 근육을 발달시켜 팔뚝의 균형 잡힌 발달과 손목 부상 예방에 도움을 줍니다. 가벼운 무게로 시작하세요.",
                sets: "3세트 × 15~20회",
                anim: "curl"
            }
        ]
    },
    abs: {
        name: "복직근 / 외복사근 (Rectus Abdominis / External Oblique)",
        exercises: [
            {
                name: "플랭크 (Plank)",
                target: "복횡근, 복직근, 코어 전체",
                desc: "엎드린 자세에서 전완과 발끝으로 몸을 지탱합니다. 머리부터 발끝까지 일직선을 유지하며 배에 힘을 줍니다. 엉덩이가 올라가거나 허리가 처지지 않도록 합니다. 호흡은 자연스럽게 유지하면서 목표 시간 동안 버텨보세요. 코어 안정성의 기본 운동입니다.",
                sets: "3세트 × 30~60초",
                anim: "plank"
            },
            {
                name: "크런치 (Crunch)",
                target: "복직근 상부",
                desc: "바닥에 누워 무릎을 세우고 양손을 귀 옆에 가볍게 댑니다. 허리를 바닥에 붙인 채로 어깨와 상체를 말아 올립니다(완전히 일어나지 않습니다). 올라갈 때 배를 강하게 수축시키고, 내려올 때 천천히 저항하며 내립니다. 목을 손으로 당기지 마세요.",
                sets: "3세트 × 15~20회",
                anim: "twist"
            },
            {
                name: "레그 레이즈 (Leg Raise)",
                target: "복직근 하부, 장요근",
                desc: "바닥에 누워 양손을 엉덩이 옆에 놓고 다리를 모읍니다. 허리를 바닥에 밀착시킨 상태로 다리를 수직(90도)까지 들어올립니다. 내릴 때 다리가 바닥에 닿기 직전까지만 내려 복근의 긴장을 유지하세요. 허리가 뜨면 부상 위험이 있으니 주의합니다.",
                sets: "3세트 × 12~15회",
                anim: "raise"
            },
            {
                name: "러시안 트위스트 (Russian Twist)",
                target: "외복사근, 내복사근, 복직근",
                desc: "바닥에 앉아 상체를 약 45도 뒤로 기울이고 무릎을 굽힙니다. 양손을 모으거나 메디신볼을 들고 상체를 좌우로 비틀어 옆구리를 번갈아 자극합니다. 발을 바닥에서 살짝 들면 난이도가 올라갑니다. 허리가 아닌 복부의 회전력으로 움직이세요.",
                sets: "3세트 × 20회 (좌우 합산)",
                anim: "twist"
            }
        ]
    },
    quads: {
        name: "대퇴사두근 / 대퇴이두근 (Quadriceps / Hamstrings)",
        exercises: [
            {
                name: "스쿼트 (Squat)",
                target: "대퇴사두근, 대둔근, 햄스트링, 코어",
                desc: "바벨을 승모근 위에 올리고 발을 어깨너비로 벌립니다. 가슴을 펴고 엉덩이를 뒤·아래로 빼며 앉습니다. 무릎이 발끝 방향과 일치하도록 하고, 대퇴부가 바닥과 평행이 되거나 그 아래까지 내려갑니다. 발뒤꿈치에 힘을 주며 일어납니다. '운동의 왕'이라 불리는 전신 복합 운동입니다.",
                sets: "4세트 × 6~10회",
                anim: "squat"
            },
            {
                name: "레그 프레스 (Leg Press)",
                target: "대퇴사두근, 대둔근",
                desc: "레그 프레스 머신에 앉아 발판에 발을 어깨너비로 올립니다. 안전장치를 해제하고 무릎을 굽혀 판을 가슴 쪽으로 내립니다(무릎 90도). 발판을 밀어 다리를 펴되, 무릎을 완전히 잠그지(락아웃) 않습니다. 발 위치를 높이면 둔근, 낮추면 사두근에 더 자극이 갑니다.",
                sets: "4세트 × 10~12회",
                anim: "press"
            },
            {
                name: "런지 (Lunge)",
                target: "대퇴사두근, 대둔근, 햄스트링, 균형감각",
                desc: "서서 한 발을 크게 앞으로 내딛습니다. 앞무릎이 90도가 되도록 몸을 낮추고, 뒷무릎이 바닥에 거의 닿을 때까지 내려갑니다. 앞발의 뒤꿈치로 밀어 원래 자세로 돌아옵니다. 좌우 균형 발달과 단일 다리 근력 강화에 탁월합니다.",
                sets: "3세트 × 10~12회 (각 다리)",
                anim: "squat"
            },
            {
                name: "레그 컬 (Leg Curl)",
                target: "대퇴이두근 (햄스트링)",
                desc: "레그 컬 머신에 엎드려 발목 뒤쪽에 패드를 위치시킵니다. 허벅지 뒷면 근육을 수축시켜 발을 엉덩이 쪽으로 당깁니다. 정점에서 2초간 유지한 뒤 천천히 내립니다. 허벅지 앞쪽(사두근)과의 근력 균형을 맞추는 데 필수적인 운동입니다.",
                sets: "3세트 × 12~15회",
                anim: "curl"
            }
        ]
    },
    calves: {
        name: "비복근 / 가자미근 (Gastrocnemius / Soleus)",
        exercises: [
            {
                name: "스탠딩 카프 레이즈 (Standing Calf Raise)",
                target: "비복근 (종아리 외측 볼록한 근육)",
                desc: "카프 레이즈 머신에 서거나 계단 끝에 앞발만 올립니다. 발뒤꿈치를 최대한 아래로 내려 종아리를 늘린 뒤, 까치발을 들듯 발뒤꿈치를 최대한 높이 들어올립니다. 정점에서 2초간 유지합니다. 빠르게 하지 말고 천천히 수축과 이완을 반복하세요.",
                sets: "4세트 × 15~20회",
                anim: "press"
            },
            {
                name: "시티드 카프 레이즈 (Seated Calf Raise)",
                target: "가자미근 (종아리 깊은 층 근육)",
                desc: "앉은 상태에서 무릎 위에 패드를 올리고 수행합니다. 스탠딩과 달리 무릎이 굽혀진 상태이므로 비복근보다 가자미근에 더 집중됩니다. 종아리 전체의 균형 잡힌 발달을 위해 스탠딩과 함께 병행하세요.",
                sets: "3세트 × 15~20회",
                anim: "press"
            }
        ]
    }
};

// ==================== Animation HTML Generators ====================
function getAnimHTML(type) {
    const anims = {
        press: `<div class="stick-figure anim-press">
            <div class="stick-head"></div>
            <div class="stick-body"></div>
            <div class="stick-arms"></div>
            <div class="stick-bar"></div>
        </div>`,
        squat: `<div class="stick-figure anim-squat">
            <div class="stick-head"></div>
            <div class="stick-body"></div>
            <div class="stick-legs"></div>
        </div>`,
        curl: `<div class="stick-figure anim-curl">
            <div class="stick-upper"></div>
            <div class="stick-forearm"></div>
            <div class="stick-weight"></div>
        </div>`,
        pull: `<div class="stick-figure anim-pull">
            <div class="stick-bar"></div>
            <div class="stick-head"></div>
            <div class="stick-arms"></div>
            <div class="stick-body"></div>
        </div>`,
        raise: `<div class="stick-figure anim-raise">
            <div class="stick-head"></div>
            <div class="stick-body"></div>
            <div class="stick-arm-l"></div>
            <div class="stick-arm-r"></div>
            <div class="stick-db-l"></div>
            <div class="stick-db-r"></div>
        </div>`,
        plank: `<div class="stick-figure anim-plank">
            <div class="stick-head"></div>
            <div class="stick-body"></div>
            <div class="stick-arms"></div>
            <div class="stick-legs"></div>
        </div>`,
        deadlift: `<div class="stick-figure anim-deadlift">
            <div class="stick-head"></div>
            <div class="stick-body"></div>
            <div class="stick-legs"></div>
            <div class="stick-bar"></div>
        </div>`,
        twist: `<div class="stick-figure anim-twist">
            <div class="stick-head"></div>
            <div class="stick-body"></div>
            <div class="stick-arms"></div>
        </div>`
    };
    return anims[type] || anims.press;
}

// ==================== Body Calculator ====================
function calculateAll() {
    const gender = document.getElementById('gender').value;
    const age = parseFloat(document.getElementById('age').value);
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const activity = parseFloat(document.getElementById('activity').value);

    // BMI
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    let status, statusColor;
    if (bmi < 18.5) { status = '저체중 🔵'; statusColor = '#3498db'; }
    else if (bmi < 23) { status = '정상 🟢'; statusColor = '#2ecc71'; }
    else if (bmi < 25) { status = '과체중 🟡'; statusColor = '#f1c40f'; }
    else if (bmi < 30) { status = '1단계 비만 🟠'; statusColor = '#e67e22'; }
    else { status = '2단계 비만 🔴'; statusColor = '#e74c3c'; }

    document.getElementById('bmiValue').textContent = bmi.toFixed(1);
    document.getElementById('bmiStatus').textContent = status;
    document.getElementById('bmiStatus').style.color = statusColor;
    const bmiPct = Math.min(Math.max((bmi - 15) / 25 * 100, 0), 100);
    document.getElementById('bmiIndicator').style.left = bmiPct + '%';
    document.getElementById('bmiDetail').innerHTML = `
        BMI = 체중(kg) ÷ 키(m)² = ${weight} ÷ ${heightM.toFixed(2)}²<br>
        <small>※ 대한비만학회 기준: 저체중(&lt;18.5), 정상(18.5~22.9), 과체중(23~24.9), 비만(≥25)</small>
    `;

    // BMR (Mifflin-St Jeor)
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    const tdee = bmr * activity;
    document.getElementById('bmrValue').textContent = Math.round(bmr) + ' kcal';
    document.getElementById('tdeeValue').textContent = `일일 총 소모량(TDEE): ${Math.round(tdee)} kcal`;
    document.getElementById('bmrDetail').innerHTML = `
        Mifflin-St Jeor 공식 사용<br>
        ${gender === 'male' ? '남성' : '여성'}: (10×${weight}) + (6.25×${height}) - (5×${age}) ${gender === 'male' ? '+5' : '-161'}<br>
        <small>TDEE = BMR × 활동계수(${activity})</small>
    `;

    // Protein
    let pMult;
    if (activity <= 1.2) pMult = 0.8;
    else if (activity <= 1.375) pMult = 1.0;
    else if (activity <= 1.55) pMult = 1.4;
    else pMult = 1.8;
    const protein = weight * pMult;
    document.getElementById('proteinValue').textContent = protein.toFixed(1) + ' g';
    document.getElementById('proteinDetail').innerHTML = `
        체중 ${weight}kg × ${pMult}g/kg = ${protein.toFixed(1)}g<br>
        <small>달걀 약 ${Math.round(protein / 6)}개 또는 닭가슴살 약 ${Math.round(protein / 31 * 100)}g에 해당</small>
    `;

    document.getElementById('results').style.display = 'grid';
}

// ==================== 1RM Calculator ====================
function calculate1RM() {
    const calc = (wId, rId) => {
        const w = parseFloat(document.getElementById(wId).value);
        const r = parseInt(document.getElementById(rId).value);
        return w * (1 + r / 30);
    };
    const bp = calc('bp_w', 'bp_r');
    const sq = calc('sq_w', 'sq_r');
    const dl = calc('dl_w', 'dl_r');

    document.getElementById('bp_result').textContent = bp.toFixed(1) + ' kg';
    document.getElementById('sq_result').textContent = sq.toFixed(1) + ' kg';
    document.getElementById('dl_result').textContent = dl.toFixed(1) + ' kg';

    const total = bp + sq + dl;
    const el = document.getElementById('totalRM');
    el.innerHTML = `🏆 3대 측정 총합: <strong style="color:var(--accent); font-size:28px;">${total.toFixed(1)} kg</strong>`;
    el.style.display = 'block';
}

// ==================== Body Map Interaction ====================
let activeMuscleParts = [];

document.querySelectorAll('.muscle').forEach(el => {
    el.addEventListener('click', () => {
        const muscle = el.dataset.muscle;
        showExercises(muscle);

        // Highlight active
        document.querySelectorAll('.muscle').forEach(m => m.classList.remove('active'));
        document.querySelectorAll(`.muscle[data-muscle="${muscle}"]`).forEach(m => m.classList.add('active'));
    });
});

function showExercises(muscleKey) {
    const data = exerciseData[muscleKey];
    if (!data) return;

    document.getElementById('panelTitle').textContent = data.name;
    const list = document.getElementById('exerciseList');
    list.innerHTML = '';

    data.exercises.forEach((ex, i) => {
        const card = document.createElement('div');
        card.className = 'exercise-card';
        card.style.animationDelay = `${i * 0.08}s`;
        card.innerHTML = `
            <div class="exercise-card-header">
                <div class="exercise-anim">${getAnimHTML(ex.anim)}</div>
                <div>
                    <div class="exercise-name">${ex.name}</div>
                    <div class="exercise-target">🎯 ${ex.target}</div>
                </div>
            </div>
            <div class="exercise-desc">${ex.desc}</div>
            <div class="exercise-meta">
                <span>📋 ${ex.sets}</span>
            </div>
        `;
        list.appendChild(card);
    });
}

function showBackExercises() {
    showExercises('back');
    document.querySelectorAll('.muscle').forEach(m => m.classList.remove('active'));
}

// ==================== Workout Routine Generator ====================
const routines = {
    "3": {
        hypertrophy: {
            name: "3일 전신 분할 (Full Body Split)",
            days: [
                { day: "Day 1", focus: "전신 A - 가슴/등/하체", exercises: [
                    { name: "벤치 프레스", sets: "4×10" },
                    { name: "바벨 로우", sets: "4×10" },
                    { name: "스쿼트", sets: "4×8" },
                    { name: "사이드 레터럴 레이즈", sets: "3×15" },
                    { name: "바벨 컬", sets: "3×12" },
                    { name: "플랭크", sets: "3×45초" }
                ]},
                { day: "Day 2", focus: "전신 B - 어깨/팔/하체", exercises: [
                    { name: "오버헤드 프레스", sets: "4×8" },
                    { name: "풀업 또는 랫 풀다운", sets: "4×10" },
                    { name: "레그 프레스", sets: "4×12" },
                    { name: "덤벨 컬", sets: "3×12" },
                    { name: "트라이셉스 익스텐션", sets: "3×12" },
                    { name: "러시안 트위스트", sets: "3×20" }
                ]},
                { day: "Day 3", focus: "전신 C - 복합 운동", exercises: [
                    { name: "데드리프트", sets: "4×6" },
                    { name: "인클라인 벤치 프레스", sets: "4×10" },
                    { name: "런지", sets: "3×12 (각 다리)" },
                    { name: "페이스 풀", sets: "3×15" },
                    { name: "해머 컬", sets: "3×12" },
                    { name: "레그 레이즈", sets: "3×15" }
                ]}
            ],
            tip: "전신 분할은 각 근육을 주 3회 자극할 수 있어 초·중급자에게 매우 효율적입니다. 세트 간 휴식은 60~90초, 운동 간 휴식은 2~3분을 권장합니다. 연속 이틀 운동을 피하고 충분한 회복일을 두세요."
        },
        strength: {
            name: "3일 근력 중심 전신 (Starting Strength 변형)",
            days: [
                { day: "Day 1", focus: "스쿼트/벤치/로우", exercises: [
                    { name: "스쿼트", sets: "5×5" },
                    { name: "벤치 프레스", sets: "5×5" },
                    { name: "바벨 로우", sets: "5×5" },
                    { name: "플랭크", sets: "3×60초" }
                ]},
                { day: "Day 2", focus: "스쿼트/OHP/데드", exercises: [
                    { name: "스쿼트", sets: "5×5" },
                    { name: "오버헤드 프레스", sets: "5×5" },
                    { name: "데드리프트", sets: "1×5 (워밍업 포함 5세트)" },
                    { name: "크런치", sets: "3×15" }
                ]},
                { day: "Day 3", focus: "스쿼트/벤치/로우", exercises: [
                    { name: "스쿼트", sets: "5×5" },
                    { name: "벤치 프레스", sets: "5×5" },
                    { name: "바벨 로우", sets: "5×5" },
                    { name: "바벨 컬", sets: "3×8" }
                ]}
            ],
            tip: "5×5 프로그램은 매 세션마다 2.5kg씩 무게를 점진적으로 올리는 것이 핵심입니다(점진적 과부하). 세트 간 휴식은 3~5분으로 충분히 쉬고 폼에 집중하세요."
        },
        endurance: {
            name: "3일 서킷 트레이닝 (체력/다이어트)",
            days: [
                { day: "Day 1", focus: "상체 서킷", exercises: [
                    { name: "푸시업", sets: "3×15" },
                    { name: "덤벨 로우", sets: "3×15" },
                    { name: "오버헤드 프레스", sets: "3×15" },
                    { name: "바벨 컬", sets: "3×15" },
                    { name: "딥스", sets: "3×12" },
                    { name: "플랭크", sets: "3×45초" }
                ]},
                { day: "Day 2", focus: "하체 서킷", exercises: [
                    { name: "스쿼트 (가볍게)", sets: "3×20" },
                    { name: "런지", sets: "3×15 (각 다리)" },
                    { name: "레그 컬", sets: "3×15" },
                    { name: "카프 레이즈", sets: "3×20" },
                    { name: "러시안 트위스트", sets: "3×20" },
                    { name: "레그 레이즈", sets: "3×15" }
                ]},
                { day: "Day 3", focus: "전신 서킷", exercises: [
                    { name: "데드리프트 (가볍게)", sets: "3×15" },
                    { name: "푸시업", sets: "3×12" },
                    { name: "풀업 또는 랫 풀다운", sets: "3×12" },
                    { name: "스쿼트 (가볍게)", sets: "3×15" },
                    { name: "사이드 레터럴 레이즈", sets: "3×15" },
                    { name: "크런치", sets: "3×20" }
                ]}
            ],
            tip: "서킷 트레이닝은 세트 간 휴식을 30초 이내로 짧게 하여 심박수를 높게 유지합니다. 무게는 1RM의 40~60%로 가볍게 설정하고 반복 횟수를 높이세요. 유산소 운동과 병행하면 체지방 감소에 더욱 효과적입니다."
        }
    },
    "4": {
        hypertrophy: {
            name: "4일 상체/하체 분할 (Upper/Lower Split)",
            days: [
                { day: "Day 1", focus: "상체 A - 가슴/어깨/삼두", exercises: [
                    { name: "벤치 프레스", sets: "4×8" },
                    { name: "인클라인 덤벨 프레스", sets: "3×10" },
                    { name: "오버헤드 프레스", sets: "4×8" },
                    { name: "사이드 레터럴 레이즈", sets: "3×15" },
                    { name: "케이블 푸시다운", sets: "3×12" },
                    { name: "덤벨 플라이", sets: "3×12" }
                ]},
                { day: "Day 2", focus: "하체 A - 사두/둔근/종아리", exercises: [
                    { name: "스쿼트", sets: "4×6" },
                    { name: "레그 프레스", sets: "4×10" },
                    { name: "런지", sets: "3×10 (각 다리)" },
                    { name: "레그 익스텐션", sets: "3×12" },
                    { name: "카프 레이즈", sets: "4×15" },
                    { name: "플랭크", sets: "3×45초" }
                ]},
                { day: "Day 3", focus: "상체 B - 등/이두", exercises: [
                    { name: "풀업", sets: "4×8" },
                    { name: "바벨 로우", sets: "4×8" },
                    { name: "랫 풀다운", sets: "3×10" },
                    { name: "페이스 풀", sets: "3×15" },
                    { name: "바벨 컬", sets: "3×10" },
                    { name: "해머 컬", sets: "3×12" }
                ]},
                { day: "Day 4", focus: "하체 B - 햄스트링/둔근", exercises: [
                    { name: "데드리프트", sets: "4×5" },
                    { name: "레그 컬", sets: "4×12" },
                    { name: "런지", sets: "3×12 (각 다리)" },
                    { name: "시티드 카프 레이즈", sets: "3×15" },
                    { name: "러시안 트위스트", sets: "3×20" },
                    { name: "레그 레이즈", sets: "3×15" }
                ]}
            ],
            tip: "상/하체 분할은 각 근육을 주 2회 자극하며 충분한 회복 시간을 줍니다. 월-화 / 목-금 또는 월-수 / 금-토 배치를 권장합니다. 같은 부위는 최소 48시간 이상 간격을 두세요."
        },
        strength: {
            name: "4일 근력 상/하체 분할",
            days: [
                { day: "Day 1", focus: "상체 - 밀기(Push)", exercises: [
                    { name: "벤치 프레스", sets: "5×5" },
                    { name: "오버헤드 프레스", sets: "4×6" },
                    { name: "딥스", sets: "3×8" },
                    { name: "사이드 레터럴 레이즈", sets: "3×12" }
                ]},
                { day: "Day 2", focus: "하체 - 사두 중심", exercises: [
                    { name: "스쿼트", sets: "5×5" },
                    { name: "레그 프레스", sets: "4×8" },
                    { name: "런지", sets: "3×8 (각 다리)" },
                    { name: "플랭크", sets: "3×60초" }
                ]},
                { day: "Day 3", focus: "상체 - 당기기(Pull)", exercises: [
                    { name: "바벨 로우", sets: "5×5" },
                    { name: "풀업 (가중)", sets: "4×6" },
                    { name: "페이스 풀", sets: "3×15" },
                    { name: "바벨 컬", sets: "3×8" }
                ]},
                { day: "Day 4", focus: "하체 - 후면 사슬", exercises: [
                    { name: "데드리프트", sets: "5×3" },
                    { name: "레그 컬", sets: "4×8" },
                    { name: "카프 레이즈", sets: "4×12" },
                    { name: "크런치", sets: "3×15" }
                ]}
            ],
            tip: "근력 프로그램에서는 주요 복합 운동(스쿼트, 벤치, 데드, 로우)에 집중하세요. 세트 간 휴식 3~5분, 매주 최소 무게를 2.5kg씩 올려보세요."
        },
        endurance: {
            name: "4일 체력/다이어트 분할",
            days: [
                { day: "Day 1", focus: "상체 서킷", exercises: [
                    { name: "푸시업", sets: "3×20" },
                    { name: "덤벨 로우", sets: "3×15" },
                    { name: "오버헤드 프레스 (가볍게)", sets: "3×15" },
                    { name: "덤벨 컬", sets: "3×15" },
                    { name: "딥스", sets: "3×12" }
                ]},
                { day: "Day 2", focus: "하체 서킷", exercises: [
                    { name: "스쿼트 (가볍게)", sets: "3×20" },
                    { name: "런지", sets: "3×15 (각 다리)" },
                    { name: "레그 컬", sets: "3×15" },
                    { name: "카프 레이즈", sets: "3×20" },
                    { name: "플랭크", sets: "3×60초" }
                ]},
                { day: "Day 3", focus: "상체 + 코어", exercises: [
                    { name: "푸시업 (다이아몬드)", sets: "3×12" },
                    { name: "풀업 또는 랫 풀다운", sets: "3×12" },
                    { name: "사이드 레터럴 레이즈", sets: "3×15" },
                    { name: "러시안 트위스트", sets: "3×20" },
                    { name: "크런치", sets: "3×20" }
                ]},
                { day: "Day 4", focus: "하체 + 코어", exercises: [
                    { name: "데드리프트 (가볍게)", sets: "3×15" },
                    { name: "런지 (워킹)", sets: "3×12 (각 다리)" },
                    { name: "레그 레이즈", sets: "3×15" },
                    { name: "플랭크 (사이드)", sets: "3×30초 (각 측)" }
                ]}
            ],
            tip: "운동 사이 휴식을 30~45초로 짧게 하여 심박수를 유지하세요. 유산소(LISS 또는 HIIT) 20~30분을 운동 후에 추가하면 체지방 감소 효과가 극대화됩니다."
        }
    },
    "5": {
        hypertrophy: {
            name: "5일 Push/Pull/Legs + 상체/하체",
            days: [
                { day: "Day 1", focus: "Push - 가슴/어깨/삼두", exercises: [
                    { name: "벤치 프레스", sets: "4×8" },
                    { name: "인클라인 덤벨 프레스", sets: "3×10" },
                    { name: "오버헤드 프레스", sets: "4×8" },
                    { name: "사이드 레터럴 레이즈", sets: "4×15" },
                    { name: "케이블 푸시다운", sets: "3×12" },
                    { name: "딥스", sets: "3×10" }
                ]},
                { day: "Day 2", focus: "Pull - 등/이두", exercises: [
                    { name: "풀업", sets: "4×8" },
                    { name: "바벨 로우", sets: "4×8" },
                    { name: "랫 풀다운 (넓은 그립)", sets: "3×10" },
                    { name: "페이스 풀", sets: "3×15" },
                    { name: "바벨 컬", sets: "3×10" },
                    { name: "해머 컬", sets: "3×12" }
                ]},
                { day: "Day 3", focus: "Legs - 하체/코어", exercises: [
                    { name: "스쿼트", sets: "4×6" },
                    { name: "레그 프레스", sets: "4×10" },
                    { name: "레그 컬", sets: "3×12" },
                    { name: "런지", sets: "3×10 (각 다리)" },
                    { name: "카프 레이즈", sets: "4×15" },
                    { name: "레그 레이즈", sets: "3×15" }
                ]},
                { day: "Day 4", focus: "상체 - 볼륨", exercises: [
                    { name: "인클라인 벤치 프레스", sets: "4×10" },
                    { name: "덤벨 플라이", sets: "3×12" },
                    { name: "바벨 로우 (언더그립)", sets: "4×10" },
                    { name: "프론트 레이즈", sets: "3×12" },
                    { name: "프리처 컬", sets: "3×12" },
                    { name: "트라이셉스 익스텐션", sets: "3×12" }
                ]},
                { day: "Day 5", focus: "하체 - 볼륨/약점 보완", exercises: [
                    { name: "데드리프트", sets: "4×5" },
                    { name: "런지 (워킹)", sets: "4×12 (각 다리)" },
                    { name: "레그 익스텐션", sets: "3×15" },
                    { name: "레그 컬", sets: "3×15" },
                    { name: "시티드 카프 레이즈", sets: "3×20" },
                    { name: "러시안 트위스트", sets: "3×20" }
                ]}
            ],
            tip: "5일 분할은 중급자 이상에게 적합합니다. PPL로 전체 근육을 한 바퀴 돌리고, 4·5일차에 약점 부위나 볼륨을 추가합니다. 주말 이틀은 완전 휴식 또는 가벼운 유산소를 권장합니다."
        },
        strength: {
            name: "5일 근력 중심 분할",
            days: [
                { day: "Day 1", focus: "스쿼트 중심", exercises: [
                    { name: "스쿼트", sets: "5×5" },
                    { name: "레그 프레스", sets: "3×8" },
                    { name: "레그 컬", sets: "3×10" },
                    { name: "플랭크", sets: "3×60초" }
                ]},
                { day: "Day 2", focus: "벤치 중심", exercises: [
                    { name: "벤치 프레스", sets: "5×5" },
                    { name: "인클라인 덤벨 프레스", sets: "3×8" },
                    { name: "딥스 (가중)", sets: "3×8" },
                    { name: "케이블 푸시다운", sets: "3×12" }
                ]},
                { day: "Day 3", focus: "데드리프트 중심", exercises: [
                    { name: "데드리프트", sets: "5×3" },
                    { name: "바벨 로우", sets: "4×6" },
                    { name: "풀업 (가중)", sets: "3×6" },
                    { name: "바벨 컬", sets: "3×8" }
                ]},
                { day: "Day 4", focus: "OHP 중심", exercises: [
                    { name: "오버헤드 프레스", sets: "5×5" },
                    { name: "사이드 레터럴 레이즈", sets: "4×12" },
                    { name: "페이스 풀", sets: "3×15" },
                    { name: "프론트 레이즈", sets: "3×12" }
                ]},
                { day: "Day 5", focus: "보조 운동 / 약점", exercises: [
                    { name: "스쿼트 (가볍게 70%)", sets: "3×8" },
                    { name: "벤치 (가볍게 70%)", sets: "3×8" },
                    { name: "런지", sets: "3×10 (각 다리)" },
                    { name: "카프 레이즈", sets: "4×15" },
                    { name: "크런치", sets: "3×15" }
                ]}
            ],
            tip: "각 주요 리프트에 하루를 할당하여 집중도를 높입니다. 보조 운동은 주요 리프트의 약점을 보완하는 데 사용하세요. 5일차는 가벼운 무게(70%)로 기술을 다듬는 날입니다."
        },
        endurance: {
            name: "5일 체력/다이어트 분할",
            days: [
                { day: "Day 1", focus: "상체 A", exercises: [
                    { name: "푸시업", sets: "4×20" }, { name: "덤벨 로우", sets: "3×15" },
                    { name: "덤벨 컬", sets: "3×15" }, { name: "딥스", sets: "3×12" }
                ]},
                { day: "Day 2", focus: "하체 A", exercises: [
                    { name: "스쿼트 (가볍게)", sets: "4×20" }, { name: "런지", sets: "3×15 (각)" },
                    { name: "카프 레이즈", sets: "3×20" }, { name: "플랭크", sets: "3×60초" }
                ]},
                { day: "Day 3", focus: "코어 + 유산소", exercises: [
                    { name: "크런치", sets: "3×20" }, { name: "러시안 트위스트", sets: "3×20" },
                    { name: "레그 레이즈", sets: "3×15" }, { name: "플랭크", sets: "3×60초" }
                ]},
                { day: "Day 4", focus: "상체 B", exercises: [
                    { name: "오버헤드 프레스 (가볍게)", sets: "3×15" }, { name: "풀업 또는 랫 풀다운", sets: "3×12" },
                    { name: "사이드 레터럴 레이즈", sets: "3×15" }, { name: "해머 컬", sets: "3×15" }
                ]},
                { day: "Day 5", focus: "하체 B", exercises: [
                    { name: "데드리프트 (가볍게)", sets: "3×15" }, { name: "레그 프레스", sets: "3×15" },
                    { name: "레그 컬", sets: "3×15" }, { name: "카프 레이즈", sets: "3×20" }
                ]}
            ],
            tip: "각 운동 후 20~30분의 유산소를 추가하세요. 운동 간 휴식 30~45초, 서킷 방식으로 빠르게 진행합니다."
        }
    },
    "6": {
        hypertrophy: {
            name: "6일 PPL (Push/Pull/Legs × 2)",
            days: [
                { day: "Day 1", focus: "Push A - 고중량", exercises: [
                    { name: "벤치 프레스", sets: "4×6" }, { name: "오버헤드 프레스", sets: "4×6" },
                    { name: "인클라인 덤벨 프레스", sets: "3×8" }, { name: "사이드 레터럴 레이즈", sets: "4×12" },
                    { name: "딥스", sets: "3×10" }, { name: "케이블 푸시다운", sets: "3×12" }
                ]},
                { day: "Day 2", focus: "Pull A - 고중량", exercises: [
                    { name: "데드리프트", sets: "4×5" }, { name: "풀업 (가중)", sets: "4×6" },
                    { name: "바벨 로우", sets: "4×6" }, { name: "페이스 풀", sets: "3×15" },
                    { name: "바벨 컬", sets: "3×8" }, { name: "해머 컬", sets: "3×10" }
                ]},
                { day: "Day 3", focus: "Legs A - 사두 중심", exercises: [
                    { name: "스쿼트", sets: "4×6" }, { name: "레그 프레스", sets: "4×10" },
                    { name: "런지", sets: "3×10 (각)" }, { name: "레그 익스텐션", sets: "3×12" },
                    { name: "카프 레이즈", sets: "4×15" }, { name: "플랭크", sets: "3×45초" }
                ]},
                { day: "Day 4", focus: "Push B - 고반복", exercises: [
                    { name: "인클라인 벤치 프레스", sets: "4×10" }, { name: "덤벨 플라이", sets: "3×12" },
                    { name: "사이드 레터럴 레이즈", sets: "4×15" }, { name: "프론트 레이즈", sets: "3×12" },
                    { name: "트라이셉스 익스텐션", sets: "3×12" }, { name: "푸시업", sets: "3×실패" }
                ]},
                { day: "Day 5", focus: "Pull B - 고반복", exercises: [
                    { name: "랫 풀다운 (넓은 그립)", sets: "4×10" }, { name: "바벨 로우 (언더그립)", sets: "4×10" },
                    { name: "페이스 풀", sets: "3×15" }, { name: "프리처 컬", sets: "3×12" },
                    { name: "덤벨 컬", sets: "3×12" }, { name: "리스트 컬", sets: "3×15" }
                ]},
                { day: "Day 6", focus: "Legs B - 햄/둔근 중심", exercises: [
                    { name: "루마니안 데드리프트", sets: "4×8" }, { name: "레그 컬", sets: "4×12" },
                    { name: "런지 (워킹)", sets: "3×12 (각)" }, { name: "시티드 카프 레이즈", sets: "3×20" },
                    { name: "러시안 트위스트", sets: "3×20" }, { name: "레그 레이즈", sets: "3×15" }
                ]}
            ],
            tip: "PPL×2는 각 근육을 주 2회 자극하는 인기 분할법입니다. A일은 고중량·저반복, B일은 저중량·고반복으로 다른 자극을 줍니다. 일요일은 반드시 완전 휴식하세요. 수면과 영양 관리가 특히 중요합니다."
        },
        strength: {
            name: "6일 근력 PPL",
            days: [
                { day: "Day 1", focus: "Push - 벤치 중심", exercises: [
                    { name: "벤치 프레스", sets: "5×5" }, { name: "오버헤드 프레스", sets: "3×8" },
                    { name: "딥스", sets: "3×8" }, { name: "사이드 레터럴 레이즈", sets: "3×12" }
                ]},
                { day: "Day 2", focus: "Pull - 데드 중심", exercises: [
                    { name: "데드리프트", sets: "5×3" }, { name: "바벨 로우", sets: "4×6" },
                    { name: "풀업 (가중)", sets: "3×6" }, { name: "바벨 컬", sets: "3×8" }
                ]},
                { day: "Day 3", focus: "Legs - 스쿼트 중심", exercises: [
                    { name: "스쿼트", sets: "5×5" }, { name: "레그 프레스", sets: "3×8" },
                    { name: "레그 컬", sets: "3×10" }, { name: "카프 레이즈", sets: "4×12" }
                ]},
                { day: "Day 4", focus: "Push - OHP 중심", exercises: [
                    { name: "오버헤드 프레스", sets: "5×5" }, { name: "벤치 프레스 (75%)", sets: "3×8" },
                    { name: "케이블 푸시다운", sets: "3×12" }, { name: "프론트 레이즈", sets: "3×12" }
                ]},
                { day: "Day 5", focus: "Pull - 로우 중심", exercises: [
                    { name: "바벨 로우", sets: "5×5" }, { name: "풀업", sets: "4×8" },
                    { name: "페이스 풀", sets: "3×15" }, { name: "해머 컬", sets: "3×10" }
                ]},
                { day: "Day 6", focus: "Legs - 보조", exercises: [
                    { name: "스쿼트 (75%)", sets: "3×8" }, { name: "루마니안 데드리프트", sets: "3×8" },
                    { name: "런지", sets: "3×10 (각)" }, { name: "플랭크", sets: "3×60초" }
                ]}
            ],
            tip: "주요 리프트는 5×5 또는 5×3으로 근력에 집중하고, 보조 운동은 8~12회로 근비대를 함께 노립니다."
        },
        endurance: {
            name: "6일 체력/다이어트 PPL",
            days: [
                { day: "Day 1", focus: "Push", exercises: [
                    { name: "푸시업", sets: "4×20" }, { name: "오버헤드 프레스", sets: "3×15" },
                    { name: "딥스", sets: "3×15" }, { name: "사이드 레터럴 레이즈", sets: "3×15" }
                ]},
                { day: "Day 2", focus: "Pull", exercises: [
                    { name: "풀업 또는 랫 풀다운", sets: "4×12" }, { name: "덤벨 로우", sets: "3×15" },
                    { name: "페이스 풀", sets: "3×15" }, { name: "바벨 컬", sets: "3×15" }
                ]},
                { day: "Day 3", focus: "Legs", exercises: [
                    { name: "스쿼트 (가볍게)", sets: "4×20" }, { name: "런지", sets: "3×15 (각)" },
                    { name: "레그 컬", sets: "3×15" }, { name: "카프 레이즈", sets: "3×20" }
                ]},
                { day: "Day 4~6", focus: "반복 (약간의 변화 추가)", exercises: [
                    { name: "Day 1~3과 동일하게 반복", sets: "-" },
                    { name: "코어 운동 1가지 추가", sets: "3×15~20" }
                ]}
            ],
            tip: "모든 운동 후 HIIT 또는 유산소 20분을 추가하세요. 세트 간 휴식 30초 이내, 빠른 템포로 진행합니다."
        }
    }
};

function generateRoutine() {
    const days = document.getElementById('routineDays').value;
    const goal = document.getElementById('routineGoal').value;
    const level = document.getElementById('routineLevel').value;

    const routine = routines[days]?.[goal];
    if (!routine) return;

    const container = document.getElementById('routineResult');
    
    let html = `<h2 style="margin-bottom:8px; color:var(--accent);">${routine.name}</h2>`;
    html += `<p style="color:var(--text-dim); margin-bottom:24px; font-size:14px;">
        경험 수준: ${level === 'beginner' ? '🌱 초급' : level === 'intermediate' ? '🌿 중급' : '🌳 상급'}
        ${level === 'beginner' ? ' — 세트 수를 1~2세트 줄여서 시작하세요.' : level === 'advanced' ? ' — 세트 수를 1세트 추가하거나 드롭세트를 활용하세요.' : ''}
    </p>`;

    routine.days.forEach(day => {
        html += `<div class="routine-day">
            <div class="routine-day-header">
                <span class="routine-day-name">${day.day}</span>
                <span class="routine-day-focus">${day.focus}</span>
            </div>`;
        day.exercises.forEach(ex => {
            html += `<div class="routine-exercise">
                <span class="routine-exercise-name">${ex.name}</span>
                <span class="routine-exercise-sets">${ex.sets}</span>
            </div>`;
        });
        html += `</div>`;
    });

    html += `<div class="routine-tip"><strong>💡 팁:</strong> ${routine.tip}</div>`;

    container.innerHTML = html;
    container.style.display = 'block';
}

// ==================== Cardio Routine Generator ====================
const cardioExercises = [
    { name: "빠른 걷기 (Brisk Walking)", icon: "🚶", calPerMin: 5, intensity: "low", desc: "시속 6~7km, 대화 가능한 속도" },
    { name: "조깅 (Jogging)", icon: "🏃", calPerMin: 8.5, intensity: "moderate", desc: "시속 7~9km, 약간 숨이 차는 속도" },
    { name: "달리기 (Running)", icon: "💨", calPerMin: 12, intensity: "high", desc: "시속 10km 이상, 대화 어려운 속도" },
    { name: "실내 자전거 (Cycling)", icon: "🚴", calPerMin: 7.5, intensity: "moderate", desc: "중간 저항, RPM 70~90" },
    { name: "수영 (Swimming)", icon: "🏊", calPerMin: 9, intensity: "moderate", desc: "자유형 기준, 꾸준한 페이스" },
    { name: "줄넘기 (Jump Rope)", icon: "⏫", calPerMin: 11, intensity: "high", desc: "1분 100~120회 속도" },
    { name: "로잉 머신 (Rowing)", icon: "🚣", calPerMin: 8, intensity: "moderate", desc: "중간 저항, 꾸준한 스트로크" },
    { name: "계단 오르기 (Stair Climbing)", icon: "🪜", calPerMin: 10, intensity: "high", desc: "계단 머신 또는 실제 계단" },
    { name: "일립티컬 (Elliptical)", icon: "🔄", calPerMin: 7, intensity: "moderate", desc: "중간 저항, 팔 동시 사용" },
    { name: "HIIT 인터벌", icon: "⚡", calPerMin: 10, intensity: "high", desc: "30초 전력 / 60초 휴식 반복" },
    { name: "등산 / 하이킹", icon: "🏔️", calPerMin: 7, intensity: "moderate", desc: "경사 있는 트레일 걷기" },
    { name: "에어로빅 / 댄스", icon: "💃", calPerMin: 8, intensity: "moderate", desc: "중강도 안무 동작" },
];

function generateCardio() {
    const weight = parseFloat(document.getElementById('cardioWeight').value);
    const currentBF = parseFloat(document.getElementById('currentBF').value);
    const targetBF = parseFloat(document.getElementById('targetBF').value);
    const days = parseInt(document.getElementById('cardioDays').value);
    const level = document.getElementById('cardioLevel').value;
    const weeks = parseInt(document.getElementById('cardioGoalWeeks').value);

    if (targetBF >= currentBF) {
        alert('목표 체지방률은 현재보다 낮아야 합니다!');
        return;
    }

    // 계산
    const currentFatKg = weight * (currentBF / 100);
    const leanMass = weight - currentFatKg;
    const targetWeight = leanMass / (1 - targetBF / 100);
    const fatToLose = weight - targetWeight;
    const totalCalDeficit = fatToLose * 7700; // 체지방 1kg ≈ 7700kcal
    const weeklyDeficit = totalCalDeficit / weeks;
    const dailyDeficit = weeklyDeficit / 7;
    const cardioCalPerDay = dailyDeficit * 0.5; // 유산소로 50%, 식단으로 50% 가정
    const cardioCalPerSession = (cardioCalPerDay * 7) / days;

    // 레벨에 따른 강도 필터 및 세션 시간 조정
    let allowedIntensities, maxSessionMin, warmupMin, cooldownMin;
    if (level === 'beginner') {
        allowedIntensities = ['low', 'moderate'];
        maxSessionMin = 40;
        warmupMin = 5;
        cooldownMin = 5;
    } else if (level === 'intermediate') {
        allowedIntensities = ['low', 'moderate', 'high'];
        maxSessionMin = 55;
        warmupMin = 5;
        cooldownMin = 5;
    } else {
        allowedIntensities = ['moderate', 'high'];
        maxSessionMin = 70;
        warmupMin = 5;
        cooldownMin = 5;
    }

    const available = cardioExercises.filter(e => allowedIntensities.includes(e.intensity));

    // 주간 스케줄 생성 (페이즈별로 나눔)
    function buildWeekPlan(phase, phaseWeeks) {
        const intensityMult = phase === 1 ? 0.7 : phase === 2 ? 0.9 : 1.0;
        const targetCal = cardioCalPerSession * intensityMult;
        
        const dayPlans = [];
        for (let d = 0; d < days; d++) {
            const exercises = [];
            let remaining = targetCal;
            
            // 워밍업
            exercises.push({ ...available.find(e => e.intensity === 'low') || available[0], duration: warmupMin, phase: 'warmup' });
            remaining -= (available.find(e => e.intensity === 'low') || available[0]).calPerMin * warmupMin;

            // 메인 운동 (2~3개 조합)
            const mainCount = phase === 1 ? 1 : phase === 2 ? 2 : 2;
            const shuffled = [...available].sort(() => Math.random() - 0.5);
            const selected = shuffled.slice(0, mainCount);
            
            selected.forEach(ex => {
                const dur = Math.min(Math.max(Math.round(remaining / mainCount / ex.calPerMin), 5), maxSessionMin - warmupMin - cooldownMin);
                const cal = Math.round(dur * ex.calPerMin);
                exercises.push({ ...ex, duration: dur, cal, phase: 'main' });
                remaining -= cal;
            });

            // HIIT 세션 (중급 이상, 3페이즈)
            if (phase >= 2 && level !== 'beginner' && d % 2 === 0) {
                const hiit = cardioExercises.find(e => e.name.includes('HIIT'));
                if (hiit) {
                    const dur = phase === 2 ? 10 : 15;
                    exercises.push({ ...hiit, duration: dur, cal: Math.round(dur * hiit.calPerMin), phase: 'hiit' });
                }
            }

            // 쿨다운
            exercises.push({ ...available.find(e => e.intensity === 'low') || available[0], duration: cooldownMin, phase: 'cooldown' });

            const totalDur = exercises.reduce((s, e) => s + e.duration, 0);
            const totalCal = exercises.reduce((s, e) => s + (e.cal || Math.round(e.duration * e.calPerMin)), 0);
            dayPlans.push({ day: d + 1, exercises, totalDur, totalCal });
        }
        return { phase, phaseWeeks, dayPlans };
    }

    // 3개 페이즈로 분할
    const phase1Weeks = Math.ceil(weeks * 0.3);
    const phase2Weeks = Math.ceil(weeks * 0.4);
    const phase3Weeks = weeks - phase1Weeks - phase2Weeks;

    const phases = [
        buildWeekPlan(1, phase1Weeks),
        buildWeekPlan(2, phase2Weeks),
        buildWeekPlan(3, phase3Weeks)
    ];

    const phaseNames = ['🌱 적응기 (서서히 시작)', '🔥 강화기 (본격 감량)', '💪 유지기 (마무리 스퍼트)'];
    const phaseDescs = [
        '낮은 강도로 시작하여 몸을 유산소에 적응시킵니다. 무리하지 말고 꾸준히 습관을 만드세요.',
        '강도를 높이고 HIIT를 추가합니다. 체지방 감소가 가장 빠르게 일어나는 구간입니다.',
        '감량 속도를 유지하면서 마무리합니다. 근손실 방지를 위해 단백질 섭취에 신경 쓰세요.'
    ];

    // HTML 생성
    const container = document.getElementById('cardioResult');
    let html = '';

    // 요약 카드
    html += `<div class="cardio-summary">
        <div class="cardio-stat">
            <div class="cardio-stat-label">감량 목표 체지방</div>
            <div class="cardio-stat-value">${fatToLose.toFixed(1)}</div>
            <div class="cardio-stat-unit">kg 감량 필요</div>
        </div>
        <div class="cardio-stat">
            <div class="cardio-stat-label">총 소모해야 할 칼로리</div>
            <div class="cardio-stat-value">${Math.round(totalCalDeficit).toLocaleString()}</div>
            <div class="cardio-stat-unit">kcal (${weeks}주 기준)</div>
        </div>
        <div class="cardio-stat">
            <div class="cardio-stat-label">주간 목표 칼로리 적자</div>
            <div class="cardio-stat-value">${Math.round(weeklyDeficit).toLocaleString()}</div>
            <div class="cardio-stat-unit">kcal/주 (유산소 50% + 식단 50%)</div>
        </div>
        <div class="cardio-stat">
            <div class="cardio-stat-label">예상 최종 체중</div>
            <div class="cardio-stat-value">${targetWeight.toFixed(1)}</div>
            <div class="cardio-stat-unit">kg (제지방량 ${leanMass.toFixed(1)}kg 유지 기준)</div>
        </div>
    </div>`;

    // 진행률 바
    html += `<div class="cardio-progress">
        <div class="cardio-progress-label">
            <span>현재 체지방률 ${currentBF}%</span>
            <span>목표 체지방률 ${targetBF}%</span>
        </div>
        <div class="cardio-progress-bar">
            <div class="cardio-progress-fill" style="width: ${Math.round((1 - (currentBF - targetBF) / currentBF) * 100)}%"></div>
        </div>
        <div class="cardio-progress-markers">
            <span>${currentBF}%</span>
            <span>${((currentBF + targetBF) / 2).toFixed(1)}%</span>
            <span>${targetBF}%</span>
        </div>
    </div>`;

    // 페이즈별 루틴
    phases.forEach((p, pi) => {
        html += `<h3 style="margin: 28px 0 8px; color: var(--accent);">${phaseNames[pi]} — ${p.phaseWeeks}주간</h3>`;
        html += `<p style="color: var(--text-dim); font-size: 13px; margin-bottom: 16px;">${phaseDescs[pi]}</p>`;

        p.dayPlans.forEach(day => {
            html += `<div class="cardio-week">
                <div class="cardio-week-header">
                    <span class="cardio-week-title">Day ${day.day}</span>
                    <span class="cardio-week-total">총 ${day.totalDur}분 · 약 ${day.totalCal}kcal 소모</span>
                </div>`;

            day.exercises.forEach(ex => {
                const phaseLabel = ex.phase === 'warmup' ? '🟢 워밍업' : ex.phase === 'cooldown' ? '🔵 쿨다운' : ex.phase === 'hiit' ? '🔴 HIIT' : '🟠 메인';
                const cal = ex.cal || Math.round(ex.duration * ex.calPerMin);
                html += `<div class="cardio-exercise-row">
                    <div class="cardio-exercise-icon">${ex.icon}</div>
                    <div class="cardio-exercise-info">
                        <span class="cardio-exercise-name">${ex.name}</span>
                        <span class="cardio-exercise-detail">${phaseLabel} · ${ex.desc}</span>
                    </div>
                    <div class="cardio-exercise-duration">${ex.duration}분</div>
                    <div class="cardio-exercise-cal">~${cal} kcal</div>
                </div>`;
            });
            html += `</div>`;
        });
    });

    // 팁
    html += `<div class="routine-tip">
        <strong>💡 유산소 운동 팁:</strong><br>
        • <strong>식단이 50%:</strong> 유산소만으로 감량하기 어렵습니다. 하루 약 ${Math.round(dailyDeficit * 0.5)}kcal의 식단 조절(밥 1/3공기 줄이기 등)을 병행하세요.<br>
        • <strong>근손실 방지:</strong> 단백질을 체중 1kg당 1.6~2.0g 섭취하고, 근력 운동을 병행하세요.<br>
        • <strong>공복 유산소:</strong> 아침 공복 시 저강도 유산소(빠른 걷기 30분)를 하면 체지방 연소에 효과적입니다.<br>
        • <strong>심박수 유지:</strong> 체지방 연소 최적 심박수는 최대 심박수(220-나이)의 60~70%입니다. 당신의 경우 약 ${Math.round((220 - (parseInt(document.getElementById('age').value) || 25)) * 0.65)}bpm 전후입니다.<br>
        • <strong>주간 감량 속도:</strong> 주당 ${(fatToLose / weeks).toFixed(2)}kg 감량은 ${fatToLose / weeks > 0.7 ? '⚠️ 다소 빠른 편입니다. 기간을 늘리는 것을 고려하세요.' : '✅ 건강한 범위(주 0.5~0.7kg) 내에 있습니다.'}
    </div>`;

    container.innerHTML = html;
    container.style.display = 'block';
}

// ==================== Navigation Active State ====================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Auto-calculate on load
window.addEventListener('DOMContentLoaded', () => {
    calculateAll();
    calculate1RM();
});

