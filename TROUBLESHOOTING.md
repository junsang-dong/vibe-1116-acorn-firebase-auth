# 🔧 문제 해결 가이드

브라우저에서 회원가입/로그인이 작동하지 않을 때 따라하세요.

---

## ⚠️ 가장 중요한 단계

### Firebase Console에서 이메일/비밀번호 인증 활성화

**이 단계를 건너뛰면 절대 작동하지 않습니다!**

1. **Firebase Console 접속**
   - https://console.firebase.google.com/ 
   - 프로젝트 선택: **vibefireauth**

2. **Authentication 메뉴 클릭**
   - 좌측 메뉴에서 **Authentication** 클릭
   - 상단 탭에서 **Sign-in method** 클릭

3. **이메일/비밀번호 활성화**
   ```
   Email/Password
   ┌─────────────────────────────────────┐
   │ 이메일/비밀번호                         │
   │ [사용 중지됨] ← 이것을 클릭!             │
   └─────────────────────────────────────┘
   ```
   
   클릭 후:
   ```
   ┌─────────────────────────────────────┐
   │ ☑ 사용 설정 ← ON으로 변경!              │
   │ ☐ 이메일 링크(비밀번호가 없는 로그인)      │
   │                                     │
   │ [취소]  [저장] ← 저장 클릭!             │
   └─────────────────────────────────────┘
   ```

4. **Google 로그인 활성화 (선택사항)**
   - 같은 페이지에서 **Google** 찾기
   - 활성화 토글 ON
   - 프로젝트 지원 이메일 선택
   - **저장** 클릭

---

## 🔍 브라우저 콘솔에서 확인하기

### 1. 개발자 도구 열기
- **Mac**: `Cmd + Option + I`
- **Windows**: `F12`

### 2. Console 탭 확인

페이지를 새로고침하면 다음과 같은 로그가 나타나야 합니다:

```
🔥 Firebase 초기화 상태:
  - Auth: ✅ 로드됨
  - Functions: ✅ 로드됨
  - App: ✅ 로드됨

📄 페이지 로드 완료
📝 폼 요소 확인:
  - Login Form: ✅
  - Signup Form: ✅
  - Reset Form: ✅
```

**❌ 만약 이렇게 나온다면:**
```
  - Auth: ❌ 실패
```
→ Firebase SDK가 로드되지 않았습니다. 인터넷 연결을 확인하세요.

---

## 🧪 회원가입 테스트

### 1. 브라우저에서 직접 테스트

1. http://localhost:8000 접속
2. **회원가입** 링크 클릭
3. 정보 입력:
   ```
   이름: 테스트
   이메일: mytest@test.com
   비밀번호: test123456
   비밀번호 확인: test123456
   ```
4. **회원가입** 버튼 클릭
5. 개발자 도구 Console 확인

### 2. 예상되는 콘솔 출력

#### ✅ 성공 시:
```
📝 회원가입 시도 중...
  - 이름: 테스트
  - 이메일: mytest@test.com
  - 비밀번호 길이: 10
🔥 Firebase 회원가입 API 호출 중...
✅ 회원가입 성공: pDZXYz6qICeV2jUm2AfOdZADI5F2
```

#### ❌ 이메일/비밀번호 인증이 비활성화된 경우:
```
📝 회원가입 시도 중...
  - 이름: 테스트
  - 이메일: mytest@test.com
  - 비밀번호 길이: 10
🔥 Firebase 회원가입 API 호출 중...
❌ 회원가입 오류: FirebaseError: Firebase: Error (auth/operation-not-allowed).
  - 에러 코드: auth/operation-not-allowed
  - 에러 메시지: ...
🔧 해결 방법: Firebase Console → Authentication → Sign-in method → Email/Password 활성화
```

→ **Firebase Console에서 이메일/비밀번호 인증을 활성화하세요!**

---

## 🔐 로그인 테스트

### 1. 기존 계정으로 로그인

```
이메일: naebon@naver.com
비밀번호: test123456
```

또는

```
이메일: test@example.com
비밀번호: test123456
```

### 2. 예상되는 콘솔 출력

#### ✅ 성공 시:
```
🔐 로그인 시도 중...
  - 이메일: naebon@naver.com
  - 비밀번호 입력: ✅
🔥 Firebase 로그인 API 호출 중...
✅ 로그인 성공: pDZXYz6qICeV2jUm2AfOdZADI5F2
```

#### ❌ 잘못된 비밀번호:
```
🔐 로그인 시도 중...
  - 이메일: naebon@naver.com
  - 비밀번호 입력: ✅
🔥 Firebase 로그인 API 호출 중...
❌ 로그인 오류: FirebaseError: Firebase: Error (auth/invalid-credential).
  - 에러 코드: auth/invalid-credential
  - 에러 메시지: ...
```

---

## 📊 에러 코드별 해결 방법

| 에러 코드 | 의미 | 해결 방법 |
|----------|------|----------|
| `auth/operation-not-allowed` | 인증 방식이 비활성화됨 | Firebase Console에서 Email/Password 활성화 |
| `auth/invalid-api-key` | API Key가 잘못됨 | `index.html`의 Firebase Config 확인 |
| `auth/invalid-credential` | 이메일 또는 비밀번호 오류 | 계정 정보 확인 |
| `auth/email-already-in-use` | 이미 가입된 이메일 | 로그인하거나 다른 이메일 사용 |
| `auth/network-request-failed` | 네트워크 오류 | 인터넷 연결 확인 |
| `auth/user-not-found` | 존재하지 않는 계정 | 회원가입 먼저 진행 |
| `auth/wrong-password` | 비밀번호 오류 | 비밀번호 확인 또는 재설정 |

---

## 🔄 캐시 문제 해결

브라우저 캐시 때문에 업데이트가 반영되지 않을 수 있습니다.

### 강력 새로고침:
- **Mac**: `Cmd + Shift + R`
- **Windows**: `Ctrl + Shift + F5`

### 또는:
1. 개발자 도구 열기
2. 새로고침 버튼 **우클릭**
3. **캐시 비우기 및 강력 새로고침** 선택

---

## 🌐 도메인 승인 확인

1. Firebase Console → Authentication → Settings
2. **Authorized domains** 섹션 확인
3. 다음이 있어야 합니다:
   - `localhost`
   - `vibefireauth.firebaseapp.com`

없다면 **도메인 추가** 버튼으로 추가하세요.

---

## 📞 여전히 작동하지 않는다면?

### 체크리스트:

- [ ] Firebase Console에서 **vibefireauth** 프로젝트 선택
- [ ] Authentication → Sign-in method → **Email/Password가 사용 설정됨**
- [ ] Authorized domains에 **localhost** 포함
- [ ] 로컬 서버가 **http://localhost:8000**에서 실행 중
- [ ] 브라우저 콘솔에 **Firebase 초기화 성공** 메시지
- [ ] 브라우저 캐시 삭제 및 강력 새로고침
- [ ] 인터넷 연결 정상

### 브라우저 콘솔 전체 로그 확인:

1. Console 탭 열기
2. 페이지 새로고침
3. 모든 로그 확인
4. 🔥, ✅, ❌ 이모지로 상태 파악

---

## ✅ 정상 작동 확인

모든 것이 정상이면:

1. **회원가입** 버튼 클릭 → 정보 입력 → 성공 메시지
2. **로그인** → 계정 정보 입력 → 환영 화면
3. 로그인 성공 배너에 **로그인 ID**와 **로그인 시간** 표시
4. 콘솔에 ✅ 메시지들이 표시됨

---

## 🎯 빠른 테스트 명령어

브라우저 콘솔에서 직접 실행:

```javascript
// Firebase 상태 확인
console.log('Auth:', window.firebaseAuth);
console.log('Current User:', window.firebaseAuth.currentUser);

// 수동 로그인 테스트
window.firebaseFunctions.signInWithEmailAndPassword(
    window.firebaseAuth,
    'test@example.com',
    'test123456'
).then(r => console.log('✅ 성공:', r.user.email))
 .catch(e => console.error('❌ 실패:', e.code, e.message));
```

이제 브라우저에서 정상적으로 작동할 것입니다! 🎉

