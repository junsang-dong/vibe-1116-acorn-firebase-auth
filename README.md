# Firebase Authentication 프로젝트

Firebase Authentication을 이용한 완전한 인증 시스템입니다.

## 🚀 기능

- ✅ **이메일/비밀번호 회원가입** - `createUserWithEmailAndPassword()` 사용
- ✅ **이메일/비밀번호 로그인** - `signInWithEmailAndPassword()` 사용
- ✅ **Google OAuth 로그인** - `signInWithPopup()` 사용
- ✅ **비밀번호 재설정** - `sendPasswordResetEmail()` 사용
- ✅ **로그아웃** - `signOut()` 사용
- ✅ **로그인 상태 유지** - localStorage를 통한 세션 관리
- ✅ **세션 초기화** - `clearStorage()` 함수로 로그아웃 시 완전한 초기화
- ✅ **사용자 정보 표시** - 환영 메시지와 사용자 프로필

## 📋 요구사항

- 웹 브라우저 (Chrome, Firefox, Safari 등)
- Firebase 프로젝트 (무료)
- 인터넷 연결

## 🔧 설정 방법

### 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. 새 프로젝트 생성
3. 프로젝트 이름 입력 (예: "my-auth-app")
4. Google Analytics는 선택사항

### 2. Firebase Authentication 활성화

1. Firebase Console에서 좌측 메뉴의 **Authentication** 클릭
2. **시작하기** 버튼 클릭
3. **Sign-in method** 탭 선택
4. 다음 인증 방법들을 활성화:
   - **이메일/비밀번호**: 사용 설정
   - **Google**: 사용 설정하고 프로젝트 지원 이메일 선택

### 3. 웹 앱 등록

1. Firebase Console 프로젝트 설정 (⚙️ 아이콜)
2. 앱 추가 → **웹** (</>)  선택
3. 앱 닉네임 입력 (예: "Web App")
4. Firebase SDK 구성 정보 복사

### 4. 프로젝트 설정

`index.html` 파일을 열고 Firebase 설정을 본인의 것으로 교체:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 5. 실행

단순히 `index.html` 파일을 웹 브라우저로 열면 됩니다!

**선택사항**: 로컬 서버 실행 (CORS 문제 방지)

```bash
# Python 3가 설치되어 있다면
python3 -m http.server 8000

# 또는 Node.js의 http-server
npx http-server -p 8000
```

그 다음 브라우저에서 `http://localhost:8000`으로 접속

## 📁 파일 구조

```
vibe-1116-acorn-firebase-auth/
│
├── index.html          # 메인 HTML 파일 (Firebase SDK 포함)
├── style.css           # 스타일시트 (현대적인 UI 디자인)
├── app.js              # 인증 로직 (모든 Firebase 함수 구현)
└── README.md           # 프로젝트 문서
```

## 🎯 주요 함수

### 회원가입
```javascript
createUserWithEmailAndPassword(auth, email, password)
```

### 로그인
```javascript
signInWithEmailAndPassword(auth, email, password)
```

### Google 로그인
```javascript
signInWithPopup(auth, provider)
```

### 비밀번호 재설정
```javascript
sendPasswordResetEmail(auth, email)
```

### 로그아웃
```javascript
signOut(auth)
```

### 세션 관리
```javascript
// 세션 저장
saveToLocalStorage(user)

// 세션 불러오기
loadFromLocalStorage()

// 세션 초기화
clearStorage()
```

## 🎨 UI 기능

- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원
- **폼 전환 애니메이션**: 부드러운 전환 효과
- **실시간 알림**: 성공/오류 메시지 표시
- **사용자 프로필**: 로그인 후 사용자 정보 및 통계 표시
- **현대적인 UI**: 그라데이션, 그림자, 호버 효과

## 🔒 보안 기능

- 비밀번호 최소 길이 검증 (6자리)
- 비밀번호 확인 매칭
- 이메일 형식 검증
- Firebase Security Rules (Firebase Console에서 설정 가능)

## 📱 사용자 경험

1. **로그인 화면**: 이메일/비밀번호 또는 Google로 로그인
2. **회원가입 화면**: 이름, 이메일, 비밀번호 입력
3. **비밀번호 재설정**: 이메일로 재설정 링크 받기
4. **환영 화면**: 로그인 성공 시 사용자 정보와 통계 표시

## 🐛 문제 해결

### Firebase 설정 오류
```
Error: Firebase configuration not found
```
→ `index.html`에서 Firebase 설정을 본인의 것으로 교체했는지 확인

### Google 로그인 실패
```
Error: This domain is not authorized
```
→ Firebase Console → Authentication → Settings → Authorized domains에 도메인 추가

### CORS 오류
→ 로컬 서버를 사용하거나 Firebase Hosting 사용

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 💡 추가 개선 아이디어

- [ ] 이메일 인증 기능
- [ ] 소셜 로그인 추가 (Facebook, Twitter 등)
- [ ] 사용자 프로필 편집 기능
- [ ] 다크 모드
- [ ] 다국어 지원

## 🙏 참고 자료

- [Firebase Authentication 문서](https://firebase.google.com/docs/auth)
- [Firebase JavaScript SDK](https://firebase.google.com/docs/web/setup)
- [Firebase Console](https://console.firebase.google.com/)

