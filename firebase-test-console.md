# Firebase 콘솔 테스트 명령어

## 🚀 로컬 서버 실행 완료
서버가 http://localhost:8000 에서 실행 중입니다.

## 📝 브라우저 콘솔에서 테스트하기

### 1. 개발자 도구 열기
- **Windows/Linux**: `F12` 또는 `Ctrl + Shift + I`
- **Mac**: `Cmd + Option + I`

### 2. Console 탭으로 이동

### 3. 다음 명령어들을 실행하여 Firebase 설정 확인

```javascript
// 1. Firebase Auth 객체 확인
console.log('Firebase Auth:', window.firebaseAuth);

// 2. Firebase App 객체 확인
console.log('Firebase App:', window.firebaseApp);

// 3. Firebase Config 확인 (프로젝트 설정)
console.log('Firebase Config:', window.firebaseApp.options);

// 4. 현재 인증 상태 확인
console.log('Current User:', window.firebaseAuth.currentUser);

// 5. Firebase 함수들이 제대로 로드되었는지 확인
console.log('Firebase Functions:', window.firebaseFunctions);
```

### 4. 예상되는 출력 결과

✅ **정상적인 경우:**
```javascript
Firebase Auth: Auth {app: FirebaseAppImpl, heartbeatServiceProvider: ...}
Firebase App: FirebaseAppImpl {name: '[DEFAULT]', options: {...}}
Firebase Config: {
  apiKey: "AIzaSyDwUDsSDMdOMv2jYkqyJPs0wvU3kUoVKVw",
  authDomain: "vibefireauth.firebaseapp.com",
  projectId: "vibefireauth",
  storageBucket: "vibefireauth.firebasestorage.app",
  messagingSenderId: "95421996357",
  appId: "1:95421996357:web:7311e32dd81e9d7612722c",
  measurementId: "G-QY7W4C4Z24"
}
Current User: null (로그인 전) 또는 User {uid: '...', email: '...'}
Firebase Functions: Object {createUserWithEmailAndPassword: ƒ, ...}
```

❌ **오류가 있는 경우:**
```javascript
Firebase Auth: undefined
// → Firebase SDK가 제대로 로드되지 않음
```

---

## 🧪 기능 테스트 명령어

### 테스트 계정으로 회원가입 (콘솔에서 직접)

```javascript
// 테스트 회원가입
const testEmail = 'test@example.com';
const testPassword = 'test123456';

window.firebaseFunctions.createUserWithEmailAndPassword(
    window.firebaseAuth, 
    testEmail, 
    testPassword
)
.then(userCredential => {
    console.log('✅ 회원가입 성공:', userCredential.user);
    console.log('User UID:', userCredential.user.uid);
    console.log('User Email:', userCredential.user.email);
})
.catch(error => {
    console.error('❌ 회원가입 실패:', error.code, error.message);
});
```

### 테스트 계정으로 로그인

```javascript
// 테스트 로그인
const loginEmail = 'test@example.com';
const loginPassword = 'test123456';

window.firebaseFunctions.signInWithEmailAndPassword(
    window.firebaseAuth,
    loginEmail,
    loginPassword
)
.then(userCredential => {
    console.log('✅ 로그인 성공:', userCredential.user);
    console.log('로그인 시간:', new Date(userCredential.user.metadata.lastSignInTime));
})
.catch(error => {
    console.error('❌ 로그인 실패:', error.code, error.message);
});
```

### 현재 로그인된 사용자 확인

```javascript
// 현재 사용자 정보
const currentUser = window.firebaseAuth.currentUser;

if (currentUser) {
    console.log('✅ 로그인 상태');
    console.log('UID:', currentUser.uid);
    console.log('Email:', currentUser.email);
    console.log('Display Name:', currentUser.displayName);
    console.log('Email Verified:', currentUser.emailVerified);
    console.log('Created At:', new Date(currentUser.metadata.creationTime));
} else {
    console.log('❌ 로그아웃 상태');
}
```

### 로그아웃 테스트

```javascript
// 로그아웃
window.firebaseFunctions.signOut(window.firebaseAuth)
    .then(() => {
        console.log('✅ 로그아웃 성공');
    })
    .catch(error => {
        console.error('❌ 로그아웃 실패:', error);
    });
```

### 비밀번호 재설정 이메일 발송

```javascript
// 비밀번호 재설정
const resetEmail = 'test@example.com';

window.firebaseFunctions.sendPasswordResetEmail(
    window.firebaseAuth,
    resetEmail
)
.then(() => {
    console.log('✅ 비밀번호 재설정 이메일 발송 성공');
})
.catch(error => {
    console.error('❌ 이메일 발송 실패:', error.code, error.message);
});
```

### localStorage 확인

```javascript
// 저장된 세션 정보 확인
const savedUser = localStorage.getItem('firebaseUser');
const isLoggedIn = localStorage.getItem('isLoggedIn');

console.log('Saved User:', JSON.parse(savedUser));
console.log('Is Logged In:', isLoggedIn);
```

---

## 🔍 일반적인 오류 코드와 해결방법

### `auth/email-already-in-use`
→ 이미 가입된 이메일입니다. 다른 이메일을 사용하거나 로그인하세요.

### `auth/wrong-password`
→ 비밀번호가 틀렸습니다.

### `auth/user-not-found`
→ 해당 이메일로 가입된 계정이 없습니다.

### `auth/weak-password`
→ 비밀번호는 최소 6자리 이상이어야 합니다.

### `auth/invalid-email`
→ 올바른 이메일 형식이 아닙니다.

### `auth/network-request-failed`
→ 네트워크 연결을 확인하세요.

---

## ✅ 체크리스트

- [ ] Firebase SDK가 정상적으로 로드되었나요?
- [ ] Firebase Config에 올바른 프로젝트 정보가 있나요?
- [ ] Firebase Console에서 Authentication이 활성화되어 있나요?
- [ ] 이메일/비밀번호 로그인 방식이 활성화되어 있나요?
- [ ] Google 로그인 방식이 활성화되어 있나요?
- [ ] 로컬 서버(localhost:8000)에서 실행 중인가요?

---

## 🎯 실제 UI 테스트

콘솔 명령어 외에도 실제 UI를 통해 테스트할 수 있습니다:

1. **회원가입**: 이름, 이메일, 비밀번호 입력 후 제출
2. **로그인**: 가입한 이메일/비밀번호로 로그인
3. **Google 로그인**: "Google로 로그인" 버튼 클릭
4. **비밀번호 재설정**: "비밀번호를 잊으셨나요?" 링크 클릭
5. **로그아웃**: 로그인 후 "로그아웃" 버튼 클릭

각 동작마다 우측 상단에 알림 메시지가 표시됩니다.

